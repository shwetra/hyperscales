// routes/auth.routes.js

const express = require("express");
const router = express.Router();
const AuthController = require("../controller/AdminAuthController");
const AuthMiddleware = require("../middleware/auth.middleware");

// Public
router.post("/login", AuthController.adminLogin);
router.post("/refresh-token", AuthController.refreshToken);

// Protected
router.post("/logout", AuthMiddleware.verifyToken, AuthController.logout);

// Admin Management (Super Admin & Admin only)
router.post(
  "/admin/create",
  AuthMiddleware.verifyToken,
  AuthMiddleware.checkRoles(['super_admin', 'admin']),
  AuthController.createAdmin
);

router.get(
  "/admins",
  AuthMiddleware.verifyToken,
  AuthMiddleware.checkRoles(['super_admin', 'admin']),
  AuthController.getAllAdmins
);



router.get(
  "/selsteam",
  AuthMiddleware.verifyToken,
  AuthMiddleware.checkRoles(['super_admin', 'admin', 'sales_manager', 'sales_agent']),
  AuthController.getAllSalesAgents
);

router.put(
  "/admin/:id",
  AuthMiddleware.verifyToken,
  AuthMiddleware.checkRoles(['super_admin', 'admin']),
  AuthController.updateAdmin
);

router.delete(
  "/admin/:id",
  AuthMiddleware.verifyToken,
  AuthMiddleware.checkRoles(['super_admin', 'admin']),
  AuthController.deleteAdmin
);

module.exports = router;