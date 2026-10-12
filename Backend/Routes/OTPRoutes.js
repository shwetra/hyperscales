const express = require("express");
const router = express.Router();
const OTPController = require("../controller/OTPController");

router.post("/send", OTPController.sendOTP);
router.post("/verify", OTPController.verifyOTP);
router.get("/status", OTPController.checkOTPStatus);

module.exports = router;