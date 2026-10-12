


// const axios = require("axios");
// const { Op } = require("sequelize");
// const OTP = require("../Models/OTP");

// class OTPService {
//   static async sendOTP(mobile) {
//     try {
//       const otp = Math.floor(100000 + Math.random() * 900000).toString();
//       const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

//       console.log(`📝 Saving OTP for ${mobile}: ${otp}`);

//       // ✅ Only save mobile, no email
//       await OTP.create({
//         mobile,
//         otp,
//         purpose: "signup",
//         expires_at: expiresAt,
//       });

//       console.log(`✅ OTP saved in database`);

//       try {
//         await this.sendSMS(mobile, otp);
//         console.log(`✅ SMS sent to ${mobile}`);
//       } catch (smsError) {
//         console.log("⚠️ SMS sending failed, but continuing...");
//       }

//       return {
//         success: true,
//         message: "OTP sent successfully to your mobile number",
//       };
//     } catch (error) {
//       console.error("Send OTP error:", error);
//       return {
//         success: false,
//         message: "Failed to send OTP. Please try again.",
//       };
//     }
//   }

//   static async sendSMS(mobile, otp) {
//     try {
//       const apiUrl = process.env.SMS_API_URL || "http://nimbusit.biz/api/SmsApi/SendSingleApi";
//       const userId = process.env.SMS_USER_ID || "hyperscales1biz";
//       const password = process.env.SMS_PASSWORD || "P*Nw7IOM";
//       const senderId = process.env.SMS_SENDER_ID || "HYPRSH";
//       const entityId = process.env.SMS_ENTITY_ID || "1701175861113974521";
//       const templateId = process.env.SMS_TEMPLATE_ID || "1707176249902375824";

//       const message = `Dear User, use ${otp} as your OTP to verify your mobile number. This code is valid for 10 minutes. Please keep it confidential. Regards, Hyper Scale`;

//       const url = `${apiUrl}?UserID=${userId}&Password=${password}&SenderID=${senderId}&Phno=${mobile}&Msg=${encodeURIComponent(message)}&EntityID=${entityId}&TemplateID=${templateId}`;

//       console.log(`📱 Sending OTP to ${mobile}`);

//       const response = await axios.get(url, {
//         timeout: 15000,
//         headers: {
//           'Accept': 'application/json',
//         }
//       });

//       console.log("📨 SMS API Response:", response.data);
//       return response.data;
//     } catch (error) {
//       console.error("❌ SMS API Error:", error.message);
//       throw error;
//     }
//   }

//   static async verifyOTP(mobile, otp) {
//     try {
//       console.log(`🔍 Verifying OTP for ${mobile}`);

//       // ✅ Only check mobile, no email
//       const otpRecord = await OTP.findOne({
//         where: {
//           mobile,
//           otp,
//           is_used: false,
//           expires_at: { [Op.gt]: new Date() },
//         },
//         order: [["createdAt", "DESC"]],
//       });

//       if (!otpRecord) {
//         console.log(`❌ No valid OTP found for ${mobile}`);
//         return {
//           success: false,
//           message: "Invalid or expired OTP",
//         };
//       }

//       if (otpRecord.attempts >= 3) {
//         return {
//           success: false,
//           message: "Too many failed attempts. Please request a new OTP.",
//         };
//       }

//       await otpRecord.update({
//         is_used: true,
//         attempts: otpRecord.attempts + 1,
//       });

//       console.log(`✅ OTP verified successfully for ${mobile}`);
//       return {
//         success: true,
//         message: "OTP verified successfully",
//       };
//     } catch (error) {
//       console.error("Verify OTP error:", error);
//       return {
//         success: false,
//         message: "Failed to verify OTP",
//       };
//     }
//   }

//   static async resendOTP(mobile) {
//     try {
//       console.log(`🔄 Resending OTP for ${mobile}`);

//       // ✅ Only invalidate by mobile
//       await OTP.update(
//         { is_used: true },
//         {
//           where: {
//             mobile,
//             is_used: false,
//             expires_at: { [Op.gt]: new Date() },
//           },
//         }
//       );

//       return await this.sendOTP(mobile);
//     } catch (error) {
//       console.error("Resend OTP error:", error);
//       return {
//         success: false,
//         message: "Failed to resend OTP. Please try again.",
//       };
//     }
//   }
// }

// module.exports = OTPService;




const axios = require("axios");
const { Op } = require("sequelize");
const OTP = require("../Models/OTP");

class OTPService {
  /**
   * Normalize mobile number - remove leading zeros and special chars
   */
  static normalizeMobile(mobile) {
    // Remove all non-digit characters
    let cleaned = mobile.replace(/\D/g, '');
    // Remove leading zeros
    cleaned = cleaned.replace(/^0+/, '');
    return cleaned;
  }

  static async sendOTP(mobile) {
    try {
      // ✅ Normalize mobile number
      const cleanMobile = this.normalizeMobile(mobile);
      
      // Validate mobile number length (should be 10 digits for India)
      if (cleanMobile.length < 10) {
        return {
          success: false,
          message: "Invalid mobile number. Please enter a valid 10-digit number.",
        };
      }

      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

      console.log(`📝 Saving OTP for ${cleanMobile}: ${otp}`);
      console.log(`⏰ Expires at: ${expiresAt}`);

      // ✅ Mark all old OTPs as used
      await OTP.update(
        { is_used: true },
        {
          where: {
            mobile: cleanMobile,
            is_used: false,
          },
        }
      );

      // ✅ Save with normalized mobile
      await OTP.create({
        mobile: cleanMobile,
        otp,
        purpose: "signup",
        expires_at: expiresAt,
      });

      console.log(`✅ OTP saved in database for ${cleanMobile}`);

      // Send SMS
      try {
        await this.sendSMS(cleanMobile, otp);
        console.log(`✅ SMS sent to ${cleanMobile}`);
      } catch (smsError) {
        console.log("⚠️ SMS sending failed, but continuing...");
      }

      return {
        success: true,
        message: "OTP sent successfully to your mobile number",
      };
    } catch (error) {
      console.error("Send OTP error:", error);
      return {
        success: false,
        message: "Failed to send OTP. Please try again.",
      };
    }
  }

  static async sendSMS(mobile, otp) {
    try {
      const apiUrl = process.env.SMS_API_URL || "http://nimbusit.biz/api/SmsApi/SendSingleApi";
      const userId = process.env.SMS_USER_ID || "hyperscales1biz";
      const password = process.env.SMS_PASSWORD || "P*Nw7IOM";
      const senderId = process.env.SMS_SENDER_ID || "HYPRSH";
      const entityId = process.env.SMS_ENTITY_ID || "1701175861113974521";
      const templateId = process.env.SMS_TEMPLATE_ID || "1707176249902375824";

      const message = `Dear User, use ${otp} as your OTP to verify your mobile number. This code is valid for 10 minutes. Please keep it confidential. Regards, Hyper Scale`;

      const url = `${apiUrl}?UserID=${userId}&Password=${password}&SenderID=${senderId}&Phno=${mobile}&Msg=${encodeURIComponent(message)}&EntityID=${entityId}&TemplateID=${templateId}`;

      console.log(`📱 Sending OTP to ${mobile}`);

      const response = await axios.get(url, {
        timeout: 15000,
        headers: {
          'Accept': 'application/json',
        }
      });

      console.log("📨 SMS API Response:", response.data);
      return response.data;
    } catch (error) {
      console.error("❌ SMS API Error:", error.message);
      throw error;
    }
  }

  static async verifyOTP(mobile, otp) {
    try {
      // ✅ Normalize mobile number
      const cleanMobile = this.normalizeMobile(mobile);
      const cleanOtp = otp.trim();

      console.log(`🔍 Verifying OTP for ${cleanMobile}: ${cleanOtp}`);
      console.log(`🕐 Current time: ${new Date()}`);

      // ✅ Find valid OTP with normalized mobile
      const otpRecord = await OTP.findOne({
        where: {
          mobile: cleanMobile,
          otp: cleanOtp,
          is_used: false,
          expires_at: { [Op.gt]: new Date() },
        },
        order: [["createdAt", "DESC"]],
      });

      if (!otpRecord) {
        console.log(`❌ No valid OTP found for ${cleanMobile}`);
        
        // Check if OTP exists but is used
        const usedOtp = await OTP.findOne({
          where: {
            mobile: cleanMobile,
            otp: cleanOtp,
            is_used: true,
          },
        });

        if (usedOtp) {
          return {
            success: false,
            message: "This OTP has already been used. Please request a new OTP.",
          };
        }

        // Check if OTP exists but expired
        const expiredOtp = await OTP.findOne({
          where: {
            mobile: cleanMobile,
            otp: cleanOtp,
            expires_at: { [Op.lt]: new Date() },
          },
        });

        if (expiredOtp) {
          return {
            success: false,
            message: "OTP has expired. Please request a new OTP.",
          };
        }

        return {
          success: false,
          message: "Invalid OTP. Please check and try again.",
        };
      }

      if (otpRecord.attempts >= 3) {
        return {
          success: false,
          message: "Too many failed attempts. Please request a new OTP.",
        };
      }

      // ✅ Mark OTP as used
      await otpRecord.update({
        is_used: true,
        attempts: otpRecord.attempts + 1,
      });

      console.log(`✅ OTP verified successfully for ${cleanMobile}`);
      return {
        success: true,
        message: "OTP verified successfully",
      };
    } catch (error) {
      console.error("Verify OTP error:", error);
      return {
        success: false,
        message: "Failed to verify OTP. Please try again.",
      };
    }
  }

  static async resendOTP(mobile) {
    try {
      // ✅ Normalize mobile number
      const cleanMobile = this.normalizeMobile(mobile);
      console.log(`🔄 Resending OTP for ${cleanMobile}`);

      // Invalidate old OTPs
      await OTP.update(
        { is_used: true },
        {
          where: {
            mobile: cleanMobile,
            is_used: false,
            expires_at: { [Op.gt]: new Date() },
          },
        }
      );

      return await this.sendOTP(cleanMobile);
    } catch (error) {
      console.error("Resend OTP error:", error);
      return {
        success: false,
        message: "Failed to resend OTP. Please try again.",
      };
    }
  }
}

module.exports = OTPService;