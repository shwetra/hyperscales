// routes/lead.routes.js

const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const LeadController = require("../controller/LeadController");
const AuthMiddleware = require("../middleware/auth.middleware");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = [".xlsx", ".xls", ".csv"].includes(
      path.extname(file.originalname).toLowerCase()
    );
    cb(ok ? null : new Error("Only .xlsx/.xls/.csv allowed"), ok);
  },
});

// 🔒 All routes require login
router.use(AuthMiddleware.verifyToken);

// ---- Any logged-in user (scope handled in controller) ----
router.get("/", LeadController.listLeads);
router.get("/stats", LeadController.stats);
router.get("/:id", LeadController.getLead);
router.put("/:id", LeadController.updateLead);

// ---- Delete (Manager/Admin only) ------- ✅ NEW
router.delete(
  "/:id",
  AuthMiddleware.checkRoles(["super_admin", "admin", "sales_manager"]),
  LeadController.deleteLead
);

// ---- Manager/Admin only ----
router.post(
  "/upload-excel",
  AuthMiddleware.checkRoles(["super_admin", "admin", "sales_manager"]),
  upload.single("file"),
  LeadController.uploadExcel
);

router.post(
  "/:id/transfer",
  AuthMiddleware.checkRoles(["super_admin", "admin", "sales_manager"]),
  LeadController.transferLead
);

router.post(
  "/bulk-transfer",
  AuthMiddleware.checkRoles(["super_admin", "admin", "sales_manager"]),
  LeadController.bulkTransfer
);

module.exports = router;