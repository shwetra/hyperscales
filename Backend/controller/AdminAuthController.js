// controller/auth.controller.js

const Admin = require('../models/AdminModels');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { ROLES } = require('../Config/roles');

class AdminAuthController {
  // ✅ Login
  static async adminLogin(req, res) {
    try {
      const { email, password } = req.body;

      const admin = await Admin.findOne({ 
        where: { email: email.toLowerCase(), status: 'active' } 
      });

      if (!admin || !(await bcrypt.compare(password, admin.password))) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      await admin.update({ last_login: new Date() });

      const accessToken = jwt.sign(
        { id: admin.id, email: admin.email, role: admin.role, role_level: admin.role_level },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );

      const refreshToken = jwt.sign(
        { id: admin.id },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: '7d' }
      );

      await admin.update({ refresh_token: refreshToken });

      return res.status(200).json({
        success: true,
        data: {
          admin: {
            id: admin.id,
            email: admin.email,
            firstname: admin.firstname,
            lastname: admin.lastname,
            role: admin.role,
            role_label: ROLES[admin.role]?.label || admin.role,
          },
          accessToken,
          refreshToken,
        },
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // ✅ Create Admin (Only Super Admin & Admin)
  static async createAdmin(req, res) {
    try {
      const { email, password, firstname, lastname, mobile, role } = req.body;

      // Check permission
      if (!['super_admin', 'admin'].includes(req.user.role)) {
        return res.status(403).json({ success: false, message: 'Permission denied' });
      }

      if (role === 'super_admin' && req.user.role !== 'super_admin') {
        return res.status(403).json({ success: false, message: 'Only Super Admin can create Super Admin' });
      }

      const existing = await Admin.findOne({ where: { email: email.toLowerCase() } });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const roleLevel = ROLES[role]?.level || 1;

      const admin = await Admin.create({
        email: email.toLowerCase(),
        password: hashedPassword,
        firstname,
        lastname,
        mobile: mobile || null,
        role,
        role_level: roleLevel,
        created_by: req.user.id,
      });

      return res.status(201).json({
        success: true,
        message: 'Admin created successfully',
        data: { id: admin.id, email: admin.email, firstname, lastname, role },
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // ✅ Get All Admins
  static async getAllAdmins(req, res) {
    try {
      if (!['super_admin', 'admin'].includes(req.user.role)) {
        return res.status(403).json({ success: false, message: 'Permission denied' });
      }

      const where = {};
      if (req.user.role === 'admin') {
        where.role = { [Op.ne]: 'super_admin' };
      }

      const admins = await Admin.findAll({
        where,
        attributes: { exclude: ['password', 'refresh_token'] },
        order: [['createdAt', 'DESC']],
      });

      return res.status(200).json({ success: true, data: admins });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // ✅ Update Admin
  static async updateAdmin(req, res) {
    try {
      const { id } = req.params;
      const admin = await Admin.findByPk(id);

      if (!admin) {
        return res.status(404).json({ success: false, message: 'Admin not found' });
      }

      if (admin.role === 'super_admin' && req.user.role !== 'super_admin') {
        return res.status(403).json({ success: false, message: 'Permission denied' });
      }

      const updates = req.body;
      if (updates.password) {
        updates.password = await bcrypt.hash(updates.password, 10);
      }
      if (updates.role) {
        updates.role_level = ROLES[updates.role]?.level || 1;
      }

      await admin.update(updates);
      return res.status(200).json({ success: true, message: 'Admin updated successfully' });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // ✅ Delete Admin
  static async deleteAdmin(req, res) {
    try {
      const { id } = req.params;

      if (parseInt(id) === req.user.id) {
        return res.status(400).json({ success: false, message: 'Cannot delete yourself' });
      }

      const admin = await Admin.findByPk(id);
      if (!admin) {
        return res.status(404).json({ success: false, message: 'Admin not found' });
      }

      if (admin.role === 'super_admin' && req.user.role !== 'super_admin') {
        return res.status(403).json({ success: false, message: 'Permission denied' });
      }

      await admin.destroy();
      return res.status(200).json({ success: true, message: 'Admin deleted successfully' });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // ✅ Refresh Token
  static async refreshToken(req, res) {
    try {
      const { refreshToken } = req.body;
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

      const admin = await Admin.findOne({
        where: { id: decoded.id, refresh_token: refreshToken },
      });

      if (!admin) {
        return res.status(401).json({ success: false, message: 'Invalid refresh token' });
      }

      const accessToken = jwt.sign(
        { id: admin.id, email: admin.email, role: admin.role, role_level: admin.role_level },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );

      return res.status(200).json({ success: true, data: { accessToken } });
    } catch (error) {
      return res.status(401).json({ success: false, message: 'Invalid refresh token' });
    }
  }

  // ✅ Logout
  static async logout(req, res) {
    try {
      await Admin.update(
        { refresh_token: null },
        { where: { id: req.user.id } }
      );
      return res.status(200).json({ success: true, message: 'Logged out successfully' });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }






  // ✅ Get All Sales Agents (for transfer dropdown etc.)
static async getAllSalesAgents(req, res) {
  try {
    if (!["super_admin", "admin", "sales_manager"].includes(req.user.role)) {
      return res.status(403).json({ success: false, message: "Permission denied" });
    }

    const agents = await Admin.findAll({
      where: { role: "sales_agent", status: "active" },
      attributes: { exclude: ["password", "refresh_token"] },
      order: [["firstname", "ASC"]],
    });

    return res.status(200).json({ success: true, data: agents });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}
}

module.exports = AdminAuthController;