const { Op } = require("sequelize");
const EmailOTP = require("../Models/EmailModels");
const WhmcsService = require("./whmcs.service");
const User = require("../Models/User");

class EmailOTPService {
  
  generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  getExpiryTime(minutes = 10) {
    return new Date(Date.now() + minutes * 60 * 1000);
  }

  async sendOTP(email, purpose = "verify_email") {
    try {
      if (!email) {
        throw new Error("Email is required");
      }

      // Check if user exists in database
      const user = await User.findOne({
        where: { email: email.toLowerCase() }
      });

      if (!user) {
        throw new Error("Email is not available in the database");
      }

      if (!user.whmcs_client_id) {
        throw new Error("WHMCS client ID not found for this user");
      }

      // Generate OTP
      const otp = this.generateOTP();
      const expiresAt = this.getExpiryTime(10);

      // Save OTP to database
      const newOTP = await EmailOTP.create({
        email: email.toLowerCase(),
        otp,
        purpose,
        expires_at: expiresAt,
        is_used: false,
        attempts: 0,
        verified: false
      });

      // Prepare OTP message
      const purposeDisplay = purpose.replace('_', ' ').toUpperCase();
      const otpMessage = `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; }
            .otp-code { 
              font-size: 32px; 
              font-weight: bold; 
              color: #4CAF50;
              padding: 20px;
              background: #f5f5f5;
              border-radius: 5px;
              text-align: center;
              letter-spacing: 5px;
            }
          </style>
        </head>
        <body>
          <h2>Your OTP for ${purposeDisplay}</h2>
          <p>Your One-Time Password is:</p>
          <div class="otp-code">${otp}</div>
          <p>This OTP is valid for 10 minutes.</p>
          <p>If you didn't request this, please ignore this email.</p>
        </body>
        </html>
      `;

      // Send email via WHMCS using user's whmcs_client_id
      await WhmcsService.sendEmail({
        id: user.whmcs_client_id,
        customtype: "general",
        customsubject: `Your OTP for ${purposeDisplay}`,
        custommessage: otpMessage
      });

      return {
        success: true,
        message: "OTP sent successfully",
        otpId: newOTP.id
      };
    } catch (error) {
      console.error("Error sending OTP:", error);
      throw new Error(error.message || "Failed to send OTP");
    }
  }

  async verifyOTP(email, otp, purpose = "verify_email") {
    try {
      // Validate inputs
      if (!email || !otp) {
        throw new Error("Email and OTP are required");
      }

      // Find the OTP record
      const otpRecord = await EmailOTP.findOne({
        where: {
          email: email.toLowerCase(),
          otp,
          purpose,
          is_used: false,
          expires_at: {
            [Op.gt]: new Date()
          }
        },
        order: [["createdAt", "DESC"]]
      });

      if (!otpRecord) {
        // Check if OTP exists but expired or used
        const existingOTP = await EmailOTP.findOne({
          where: {
            email: email.toLowerCase(),
            otp,
            purpose
          }
        });

        if (existingOTP) {
          if (existingOTP.is_used) {
            throw new Error("OTP has already been used");
          }
          if (new Date() > existingOTP.expires_at) {
            throw new Error("OTP has expired. Please request a new one");
          }
          if (existingOTP.attempts >= 5) {
            throw new Error("Maximum OTP attempts exceeded. Please request a new OTP");
          }
        }
        throw new Error("Invalid OTP");
      }

      // Check attempts
      if (otpRecord.attempts >= 5) {
        throw new Error("Maximum OTP attempts exceeded. Please request a new OTP");
      }

      // Mark as used and verified
      await otpRecord.update({
        is_used: true,
        verified: true
      });

      return {
        success: true,
        message: "OTP verified successfully",
        email: otpRecord.email,
        purpose: otpRecord.purpose
      };
    } catch (error) {
      // Increment attempts on failure
      try {
        const otpRecord = await EmailOTP.findOne({
          where: {
            email: email.toLowerCase(),
            otp,
            purpose
          }
        });
        if (otpRecord && !otpRecord.is_used) {
          await otpRecord.increment("attempts");
        }
      } catch (incrementError) {
        console.error("Error incrementing attempts:", incrementError);
      }
      throw error;
    }
  }

  async checkOTPStatus(email, purpose = "verify_email") {
    try {
      if (!email) {
        throw new Error("Email is required");
      }

      const otpRecord = await EmailOTP.findOne({
        where: {
          email: email.toLowerCase(),
          purpose,
          is_used: false
        },
        order: [["createdAt", "DESC"]]
      });

      if (!otpRecord) {
        return {
          success: true,
          hasActiveOTP: false,
          message: "No active OTP found"
        };
      }

      const isExpired = new Date() > otpRecord.expires_at;

      return {
        success: true,
        hasActiveOTP: !isExpired,
        isExpired: isExpired,
        attempts: otpRecord.attempts,
        maxAttempts: 5,
        createdAt: otpRecord.createdAt,
        expiresAt: otpRecord.expires_at,
        remainingTime: isExpired ? 0 : Math.floor((otpRecord.expires_at - new Date()) / 60000)
      };
    } catch (error) {
      console.error("Error checking OTP status:", error);
      throw new Error(error.message || "Failed to check OTP status");
    }
  }
}

module.exports = new EmailOTPService();