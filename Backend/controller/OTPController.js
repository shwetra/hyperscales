const EmailOTPService = require("../services/EmailOTPService");

class OTPController {
  // Send OTP
  static async sendOTP(req, res) {
    try {
      const { email, purpose = "verify_email" } = req.body;

      if (!email) {
        return res.status(400).json({
          success: false,
          message: "Email is required"
        });
      }

      const result = await EmailOTPService.sendOTP(email, purpose);

      return res.status(200).json({
        success: true,
        message: "OTP sent successfully",
        data: { email, purpose }
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Verify OTP
  static async verifyOTP(req, res) {
    try {
      const { email, otp, purpose = "verify_email" } = req.body;

      if (!email || !otp) {
        return res.status(400).json({
          success: false,
          message: "Email and OTP are required"
        });
      }

      const result = await EmailOTPService.verifyOTP(email, otp, purpose);

      return res.status(200).json({
        success: true,
        message: "OTP verified successfully",
        data: {
          email: result.email,
          purpose: result.purpose
        }
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Check OTP Status
  static async checkOTPStatus(req, res) {
    try {
      const { email, purpose = "verify_email" } = req.query;

      if (!email) {
        return res.status(400).json({
          success: false,
          message: "Email is required"
        });
      }

      const result = await EmailOTPService.checkOTPStatus(email, purpose);

      return res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = OTPController;