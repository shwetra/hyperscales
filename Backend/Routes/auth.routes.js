const express = require("express");
const router = express.Router();
const AuthController = require("../controller/authController");
const { authenticate } = require("../middleware/auth");


router.post("/send-otp", AuthController.sendOTP);
router.post("/verify-otp", AuthController.verifyOTP);
router.post("/resend-otp", AuthController.resendOTP);

// ============================================
// AUTH ROUTES
// ============================================
router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

// ============================================
// OAUTH ROUTES
// ============================================
router.post("/google", AuthController.googleAuth);
router.post("/facebook", AuthController.facebookAuth);

// ============================================
// PASSWORD MANAGEMENT
// ============================================
router.post("/forgot-password", AuthController.forgotPassword);
router.post("/reset-password", AuthController.resetPassword);

// ============================================
// PROTECTED ROUTES (Require Authentication)
// ============================================
router.get("/profile", authenticate, AuthController.getProfile);
router.put("/profile", authenticate, AuthController.updateProfile);
router.post("/change-password", authenticate, AuthController.changePassword);
router.post("/logout", authenticate, AuthController.logout);
router.get("/check", authenticate, AuthController.checkAuth);
router.get("/whmcs-data", authenticate, AuthController.getWhmcsData);

module.exports = router;