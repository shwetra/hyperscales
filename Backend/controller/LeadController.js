const XLSX = require("xlsx");
const { Op, fn, col } = require("sequelize");

const Lead = require("../Models/Lead.model");
const Admin = require("../Models/AdminModels");
const R2Service = require("../services/r2.service");

// Roles that can see / manage all leads
const FULL_ACCESS_ROLES = ["super_admin", "admin", "sales_manager"];
const MANAGER_ROLES = ["super_admin", "admin", "sales_manager"];

// ---------------------------------------------------------
// 🧹 Helpers for cleaning Excel data
// ---------------------------------------------------------

/**
 * Normalize a header string:
 *  - strips \r \n \t
 *  - collapses multiple spaces
 *  - trims edges
 */
function normalizeKey(k) {
  return String(k || "")
    .replace(/[\u00A0\u200B\u200C\u200D\uFEFF]/g, " ") // invisible chars
    .replace(/\*\*/g, "")                              // ← FIX: strip markdown bold
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Clean a cell value:
 *  - returns null for empty
 *  - strips leading/trailing quotes + whitespace
 *  - preserves numbers/booleans
 */
function cleanValue(v) {
  if (v === null || v === undefined) return null;
  if (typeof v !== "string") return v;
  const s = v.replace(/^["'\s]+|["'\s]+$/g, "").trim();
  return s === "" ? null : s;
}

/**
 * Pick the first non-empty value from a row given multiple possible keys.
 * e.g. pick(row, "Mail", "Email", "email")
 */
function pick(row, ...keys) {
  for (const k of keys) {
    if (row[k] !== undefined && row[k] !== null && row[k] !== "") {
      return cleanValue(row[k]);
    }
  }
  return null;
}

class LeadController {
  // =======================================================
  // 🔒 Private helpers
  // =======================================================

  static _scope(user) {
    if (!user) return { id: null };
    if (FULL_ACCESS_ROLES.includes(user.role)) return {};
    if (user.role === "sales_agent") return { assigned_to: user.id };
    return { id: null };
  }

  static _isManager(user) {
    return user && MANAGER_ROLES.includes(user.role);
  }

  static _distributeEqually(leads, agentIds) {
    if (!agentIds.length) throw new Error("No agents available to assign leads");

    const total = leads.length;
    const count = agentIds.length;
    const base = Math.floor(total / count);
    const remainder = total % count;

    const buckets = agentIds.map((agentId, i) => ({
      agentId,
      quota: base + (i < remainder ? 1 : 0),
      leads: [],
    }));

    let idx = 0;
    for (const lead of leads) {
      let tries = 0;
      while (
        buckets[idx % count].leads.length >= buckets[idx % count].quota &&
        tries < count
      ) {
        idx++;
        tries++;
      }
      buckets[idx % count].leads.push(lead);
      idx++;
    }

    return buckets;
  }

  // =======================================================
  // ✅ UPLOAD EXCEL -> R2 + AUTO DISTRIBUTE
  // =======================================================
  static async uploadExcel(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: "No file uploaded" });
      }

      // 1. Upload excel to R2
      const { url: fileUrl, key: fileKey } = await R2Service.uploadFileWithKey(
        req.file.buffer,
        req.file.originalname,
        "leads"
      );

      // 2. Parse excel as array-of-arrays (full control over headers)
      const wb = XLSX.read(req.file.buffer, { type: "buffer" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const raw = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: null });

      if (!raw.length || raw.length < 2) {
        await R2Service.deleteByKey(fileKey);
        return res.status(400).json({ success: false, message: "Excel has no data rows" });
      }

      // 3. Build normalized headers from row 0
      const headers = raw[0].map(normalizeKey);

      // 4. Convert remaining rows to objects keyed by normalized header
      const rows = raw
        .slice(1)
        .filter((r) => r.some((c) => c !== null && c !== ""))
        .map((r) => {
          const obj = {};
          headers.forEach((h, i) => {
            obj[h] = r[i];
          });
          return obj;
        });

      if (!rows.length) {
        await R2Service.deleteByKey(fileKey);
        return res.status(400).json({ success: false, message: "No valid rows found" });
      }

      // 5. Pick agents
      let agentIds = [];
      if (req.body.agentIds) {
        try {
          agentIds = JSON.parse(req.body.agentIds);
        } catch (_) {}
      }
      if (!agentIds.length) {
        const agents = await Admin.findAll({
          where: { role: "sales_agent", status: "active" },
          attributes: ["id"],
        });
        agentIds = agents.map((a) => a.id);
      }
      if (!agentIds.length) {
        await R2Service.deleteByKey(fileKey);
        return res.status(400).json({
          success: false,
          message: "No active sales_agent found to assign leads",
        });
      }

      // 6. Distribute
      const buckets = LeadController._distributeEqually(rows, agentIds);
      const batchCode = `BATCH-${new Date().toISOString().slice(0, 10)}-${Date.now()
        .toString()
        .slice(-4)}`;

      // 7. Save — with flexible column mapping
      const summary = {};
      for (const bucket of buckets) {
        summary[bucket.agentId] = bucket.leads.length;

        const payload = bucket.leads.map((row) => {
          // ✅ flexible key lookup — matches many possible header variants
          const lead_name =
            pick(row, "Name", "Lead Name", "Lead", "lead_name") || "Unknown";
          const phone =
            pick(row, "Number", "Mobile", "Phone", "Contact", "phone") || null;
          const email =
            pick(row, "Mail", "Email", "email", "E-mail") || null;
          const service_requirement =
            pick(
              row,
              "Services Requirement",
              "Service Requirement",
              "Service",
              "Requirement",
              "service_requirement"
            ) || null;
          const wa_status =
            pick(row, "WA Message Status", "WA Status", "WhatsApp Status") || null;
          const remark_1 = pick(row, "Remark 1", "Remark1") || null;
          const remark_2 = pick(row, "Remark 2", "Remark2") || null;
          const remark_3 = pick(row, "Remark 3", "Remark3") || null;
          const remark_4 = pick(row, "Remark 4", "Remark4") || null;
          const lead_status =
            pick(row, "Status", "Lead Status", "lead_status") || "New";
          const entry_date =
            pick(row, "Date", "Entry Date", "entry_date") || new Date();

          // count how many remarks are present
          const touchpoint_count = [remark_1, remark_2, remark_3, remark_4].filter(
            (x) => x !== null
          ).length;

          return {
            lead_name,
            phone,
            email,
            service_requirement,
            wa_status,
            remark_1,
            remark_2,
            remark_3,
            remark_4,
            lead_status,
            entry_date,
            touchpoint_count,
            source_file: fileKey,

            assigned_to: bucket.agentId,
            assigned_by: req.user.id,
            assigned_at: new Date(),
            distribution_batch: batchCode,
          };
        });

        await Lead.bulkCreate(payload);
      }

      return res.status(201).json({
        success: true,
        message: "Leads uploaded and distributed successfully",
        data: {
          batchCode,
          total_leads: rows.length,
          total_agents: agentIds.length,
          summary,
          source_file_url: fileUrl,
          source_file_key: fileKey,
        },
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // =======================================================
  // ✅ LIST LEADS (role-scoped)
  // =======================================================
  static async listLeads(req, res) {
    try {
      const where = LeadController._scope(req.user);

      const leads = await Lead.findAll({
        where,
        include: [
          { model: Admin, as: "assignee", attributes: ["id", "firstname", "lastname", "role"] },
          { model: Admin, as: "assigner", attributes: ["id", "firstname", "lastname", "role"] },
        ],
        order: [["id", "DESC"]],
      });

      const data = leads.map((l) => {
        const j = l.toJSON();
        j.assignment_label = j.assigner
          ? `${j.assigner.firstname} assigned to ${j.assignee?.firstname || "—"}`
          : "Auto-distributed";
        return j;
      });

      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // =======================================================
  // ✅ GET ONE LEAD
  // =======================================================
  static async getLead(req, res) {
    try {
      const lead = await Lead.findByPk(req.params.id, {
        include: [
          { model: Admin, as: "assignee", attributes: ["id", "firstname", "lastname", "role"] },
          { model: Admin, as: "assigner", attributes: ["id", "firstname", "lastname", "role"] },
        ],
      });

      if (!lead) {
        return res.status(404).json({ success: false, message: "Lead not found" });
      }

      const isManager = LeadController._isManager(req.user);
      const isOwner = lead.assigned_to === req.user.id;

      if (!isManager && !isOwner) {
        return res.status(403).json({ success: false, message: "Permission denied" });
      }

      return res.status(200).json({ success: true, data: lead });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // =======================================================
  // ✅ UPDATE LEAD
  // =======================================================
  static async updateLead(req, res) {
    try {
      const lead = await Lead.findByPk(req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: "Lead not found" });
      }

      const isManager = LeadController._isManager(req.user);
      const isOwner = lead.assigned_to === req.user.id;

      if (!isManager && !isOwner) {
        return res.status(403).json({ success: false, message: "Permission denied" });
      }

      const updates = { ...req.body };

      // Agents cannot change assignment fields
      if (!isManager) {
        delete updates.assigned_to;
        delete updates.assigned_by;
        delete updates.assigned_at;
        delete updates.distribution_batch;
      }

      // Recompute touchpoint count
      const remarkFields = ["remark_1", "remark_2", "remark_3", "remark_4"];
      let touchCount = 0;
      for (const f of remarkFields) if (updates[f] || lead[f]) touchCount++;
      updates.touchpoint_count = touchCount;
      updates.last_contact_date = new Date();

      await lead.update(updates);

      return res.status(200).json({
        success: true,
        message: "Lead updated successfully",
        data: lead,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // =======================================================
  // ✅ DELETE LEAD (manager only)
  // =======================================================
  static async deleteLead(req, res) {
    try {
      const lead = await Lead.findByPk(req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: "Lead not found" });
      }

      await lead.destroy();

      return res.status(200).json({
        success: true,
        message: "Lead deleted successfully",
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // =======================================================
  // ✅ TRANSFER ONE LEAD (manager only)
  // =======================================================
  static async transferLead(req, res) {
    try {
      const { to_admin_id, reason } = req.body;

      if (!to_admin_id) {
        return res.status(400).json({ success: false, message: "to_admin_id is required" });
      }

      const lead = await Lead.findByPk(req.params.id);
      if (!lead) {
        return res.status(404).json({ success: false, message: "Lead not found" });
      }

      if (lead.assigned_to === parseInt(to_admin_id)) {
        return res.status(400).json({
          success: false,
          message: "Lead already assigned to this agent",
        });
      }

      const target = await Admin.findByPk(to_admin_id);
      if (!target || target.status !== "active") {
        return res.status(400).json({ success: false, message: "Target agent invalid/inactive" });
      }

      const previousOwnerId = lead.assigned_to;

      await lead.update({
        assigned_to: to_admin_id,
        assigned_by: req.user.id,
        assigned_at: new Date(),
      });

      return res.status(200).json({
        success: true,
        message: "Lead transferred successfully",
        data: {
          lead_id: lead.id,
          from_admin_id: previousOwnerId,
          to_admin_id: target.id,
          assigned_by: req.user.id,
          reason: reason || null,
        },
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // =======================================================
  // ✅ BULK TRANSFER (manager only)
  // =======================================================
  static async bulkTransfer(req, res) {
    try {
      const { lead_ids, to_admin_id } = req.body;

      if (!Array.isArray(lead_ids) || !lead_ids.length || !to_admin_id) {
        return res.status(400).json({
          success: false,
          message: "lead_ids[] and to_admin_id are required",
        });
      }

      const target = await Admin.findByPk(to_admin_id);
      if (!target || target.status !== "active") {
        return res.status(400).json({ success: false, message: "Target agent invalid/inactive" });
      }

      const [updated] = await Lead.update(
        {
          assigned_to: to_admin_id,
          assigned_by: req.user.id,
          assigned_at: new Date(),
        },
        { where: { id: { [Op.in]: lead_ids } } }
      );

      return res.status(200).json({
        success: true,
        message: `${updated} lead(s) transferred`,
        data: { updated, to_admin_id },
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // =======================================================
  // ✅ STATS (role-scoped)
  // =======================================================
  static async stats(req, res) {
    try {
      const where = LeadController._scope(req.user);

      const total = await Lead.count({ where });

      const byStatus = await Lead.findAll({
        where,
        attributes: ["lead_status", [fn("COUNT", col("lead_status")), "count"]],
        group: ["lead_status"],
        raw: true,
      });

      return res.status(200).json({
        success: true,
        data: { total, byStatus },
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = LeadController;