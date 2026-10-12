const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");
const User = require("../Models/User");
const OTP = require("../Models/OTP");
const OTPService = require("../services/otp.service");
const WhmcsService = require("../services/whmcs.service");

class AuthController {
  // ============================================
  // JWT TOKEN GENERATOR
  // ============================================

  static generateToken(user) {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        whmcs_client_id: user.whmcs_client_id,
        firstname: user.firstname,
        lastname: user.lastname,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || "7d" }
    );
  }

  // ============================================
  // OTP METHODS
  // ============================================

  static async sendOTP(req, res) {
    try {
      const { mobile } = req.body;

      if (!mobile) {
        return res.status(400).json({
          success: false,
          message: "Mobile number is required",
        });
      }

      // Check if mobile already exists
      const existingUser = await User.findOne({ where: { mobile } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Mobile number already registered",
        });
      }

      const result = await OTPService.sendOTP(mobile);

      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message,
        });
      }

      return res.status(200).json({
        success: true,
        message: "OTP sent successfully to your mobile number",
      });
    } catch (error) {
      console.error("Send OTP error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP",
      });
    }
  }

  static async verifyOTP(req, res) {
    try {
      const { mobile, otp } = req.body;

      if (!mobile || !otp) {
        return res.status(400).json({
          success: false,
          message: "Mobile and OTP are required",
        });
      }

      const result = await OTPService.verifyOTP(mobile, otp);

      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message,
        });
      }

      return res.status(200).json({
        success: true,
        message: "OTP verified successfully",
      });
    } catch (error) {
      console.error("Verify OTP error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to verify OTP",
      });
    }
  }

  static async resendOTP(req, res) {
    try {
      const { mobile } = req.body;

      if (!mobile) {
        return res.status(400).json({
          success: false,
          message: "Mobile number is required",
        });
      }

      const result = await OTPService.resendOTP(mobile);

      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message,
        });
      }

      return res.status(200).json({
        success: true,
        message: "OTP resent successfully to your mobile number",
      });
    } catch (error) {
      console.error("Resend OTP error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to resend OTP",
      });
    }
  }

  // ============================================
  // REGISTER - Using WhmcsService
  // ============================================

  static async register(req, res) {
    try {
      const {
        firstname,
        lastname,
        email,
        mobile,
        password,
        business_name,
        address1,
        city,
        state,
        postcode,
        country,
        otp,
      } = req.body;

      console.log("📝 Registration attempt:", { firstname, lastname, email, mobile });

      // Validate required fields
      if (!firstname || !lastname || !email || !mobile || !password || !otp) {
        return res.status(400).json({
          success: false,
          message: "All fields including OTP are required",
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 6 characters",
        });
      }

      // Normalize mobile number (remove leading zeros)
      const cleanMobile = mobile.replace(/^0+/, '');

      // Check if OTP was already verified
      const otpRecord = await OTP.findOne({
        where: {
          mobile: cleanMobile,
          otp: otp,
          is_used: true,
          expires_at: { [Op.gt]: new Date() },
        },
        order: [["createdAt", "DESC"]],
      });

      if (!otpRecord) {
        return res.status(400).json({
          success: false,
          message: "OTP not verified. Please verify OTP first.",
        });
      }

      // Check if email exists
      const existingEmail = await User.findOne({ where: { email } });
      if (existingEmail) {
        return res.status(400).json({
          success: false,
          message: "Email already registered",
        });
      }

      // Check if mobile exists
      const existingMobile = await User.findOne({ where: { mobile: cleanMobile } });
      if (existingMobile) {
        return res.status(400).json({
          success: false,
          message: "Mobile number already registered",
        });
      }

      // ============================================
      // STEP 1: CREATE CLIENT IN WHMCS
      // ============================================
      console.log("📝 Creating WHMCS client...");

      const whmcsResult = await WhmcsService.addClient({
        firstname,
        lastname,
        email,
        password,
        companyname: business_name || "",
        address1: address1 || "N/A",
        address2: "",
        city: city || "N/A",
        state: state || "N/A",
        postcode: postcode || "00000",
        country: country || "US",
        phonenumber: cleanMobile,
        currency: 1,
   
  
  // VERY IMPORTANT
  taxexempt: false,


      });

      console.log("✅ WHMCS Result:", whmcsResult);

      if (whmcsResult.result !== "success") {
        return res.status(400).json({
          success: false,
          message: `WHMCS registration failed: ${whmcsResult.message || "Unknown error"}`,
        });
      }

      // ============================================
      // STEP 2: CREATE USER IN LOCAL DB
      // ============================================
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        firstname,
        lastname,
        email,
        mobile: cleanMobile,
        password: hashedPassword,
        business_name: business_name || null,
        whmcs_client_id: whmcsResult.clientid,
        oauth_provider: "local",
        is_verified: true,
        status: "active",
      });

      // ============================================
      // STEP 3: GENERATE JWT TOKEN
      // ============================================
      const token = AuthController.generateToken(user);

      return res.status(201).json({
        success: true,
        message: "Account created successfully",
        token,
        user: {
          id: user.id,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          business_name: user.business_name,
          mobile: user.mobile,
          whmcs_client_id: user.whmcs_client_id,
          is_verified: user.is_verified,
        },
      });
    } catch (error) {
      console.error("Registration error:", error);
      return res.status(500).json({
        success: false,
        message: "Registration failed: " + error.message,
      });
    }
  }

  // ============================================
  // LOGIN - Using WhmcsService
  // ============================================

  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email and password are required",
        });
      }

      // ============================================
      // STEP 1: CHECK LOCAL DB FIRST
      // ============================================
      let user = await User.findOne({
        where: { email },
        attributes: { include: ["password"] },
      });

      if (user && user.password) {
        const isValid = await bcrypt.compare(password, user.password);
        if (isValid) {
          const token = AuthController.generateToken(user);
          return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
              id: user.id,
              email: user.email,
              firstname: user.firstname,
              lastname: user.lastname,
              business_name: user.business_name,
              mobile: user.mobile,
              whmcs_client_id: user.whmcs_client_id,
            },
          });
        }
      }

      // ============================================
      // STEP 2: TRY WHMCS VALIDATION
      // ============================================
      try {
        console.log("📡 Validating login with WHMCS...");
        const whmcsResult = await WhmcsService.validateLogin(email, password);
        console.log("✅ WHMCS Validation Result:", whmcsResult);

        if (whmcsResult.result === "success") {
          const whmcsClientId = whmcsResult.clientid;

          if (!user) {
            // User doesn't exist locally, fetch from WHMCS
            console.log("📡 Fetching client details from WHMCS...");
            const clientDetails = await WhmcsService.getClientDetails(whmcsClientId);
            console.log("✅ Client Details:", clientDetails);

            if (clientDetails.result === "success") {
              const client = clientDetails.client;
              const hashedPassword = await bcrypt.hash(password, 10);
              user = await User.create({
                firstname: client.firstname,
                lastname: client.lastname,
                email: client.email,
                mobile: client.phonenumber || null,
                password: hashedPassword,
                business_name: client.companyname || null,
                whmcs_client_id: whmcsClientId,
                oauth_provider: "local",
                is_verified: true,
                status: "active",
              });
            }
          }

          if (user) {
            const token = AuthController.generateToken(user);
            return res.status(200).json({
              success: true,
              message: "Login successful (synced from WHMCS)",
              token,
              user: {
                id: user.id,
                email: user.email,
                firstname: user.firstname,
                lastname: user.lastname,
                business_name: user.business_name,
                mobile: user.mobile,
                whmcs_client_id: user.whmcs_client_id,
              },
            });
          }
        }
      } catch (whmcsError) {
        console.log("WHMCS validation failed:", whmcsError.message);
      }

      // ============================================
      // STEP 3: AUTHENTICATION FAILED
      // ============================================
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({
        success: false,
        message: "Login failed: " + error.message,
      });
    }
  }

  // ============================================
  // GOOGLE OAUTH - Using WhmcsService
  // ============================================

  static async googleAuth(req, res) {
    try {
      const { oauthId, email, firstname, lastname, oauthToken, picture } = req.body;

      if (!oauthId || !email) {
        return res.status(400).json({
          success: false,
          message: "OAuth ID and email are required",
        });
      }

      // ============================================
      // STEP 1: CHECK IF USER EXISTS BY OAUTH ID
      // ============================================
      let user = await User.findOne({
        where: { oauth_provider: "google", oauth_id: oauthId },
      });

      if (user) {
        await user.update({
          oauth_token: oauthToken || null,
          profile_picture: picture || null,
        });

        const token = AuthController.generateToken(user);
        return res.status(200).json({
          success: true,
          message: "Login successful",
          token,
          user: {
            id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            business_name: user.business_name,
            mobile: user.mobile,
            whmcs_client_id: user.whmcs_client_id,
          },
        });
      }

      // ============================================
      // STEP 2: CHECK IF EMAIL EXISTS
      // ============================================
      user = await User.findOne({ where: { email } });

      if (user) {
        await user.update({
          oauth_provider: "google",
          oauth_id: oauthId,
          oauth_token: oauthToken || null,
          profile_picture: picture || null,
        });

        const token = AuthController.generateToken(user);
        return res.status(200).json({
          success: true,
          message: "Google account linked successfully",
          token,
          user: {
            id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            business_name: user.business_name,
            mobile: user.mobile,
            whmcs_client_id: user.whmcs_client_id,
          },
        });
      }

      // ============================================
      // STEP 3: CREATE NEW USER IN WHMCS
      // ============================================
      const tempPassword = Math.random().toString(36).slice(-8);

      console.log("📝 Creating WHMCS client for Google user...");
      const whmcsResult = await WhmcsService.addClient({
        firstname: firstname || "Google",
        lastname: lastname || "User",
        email: email,
        password: tempPassword,
        companyname: "",
        address1: "N/A",
        city: "N/A",
        state: "N/A",
        postcode: "00000",
        country: "US",
        phonenumber: "0000000000",
      });

      if (whmcsResult.result !== "success") {
        return res.status(400).json({
          success: false,
          message: `WHMCS registration failed: ${whmcsResult.message}`,
        });
      }

      // ============================================
      // STEP 4: CREATE USER IN LOCAL DB
      // ============================================
      user = await User.create({
        email,
        firstname: firstname || "Google",
        lastname: lastname || "User",
        password: null,
        whmcs_client_id: whmcsResult.clientid,
        oauth_provider: "google",
        oauth_id: oauthId,
        oauth_token: oauthToken || null,
        profile_picture: picture || null,
        is_verified: true,
        status: "active",
      });

      const token = AuthController.generateToken(user);
      return res.status(201).json({
        success: true,
        message: "Account created with Google",
        token,
        user: {
          id: user.id,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          business_name: user.business_name,
          mobile: user.mobile,
          whmcs_client_id: user.whmcs_client_id,
        },
      });
    } catch (error) {
      console.error("Google auth error:", error);
      return res.status(500).json({
        success: false,
        message: "Google authentication failed: " + error.message,
      });
    }
  }

  // ============================================
  // FACEBOOK OAUTH - Using WhmcsService
  // ============================================

  static async facebookAuth(req, res) {
    try {
      const { oauthId, email, firstname, lastname, oauthToken, picture } = req.body;

      if (!oauthId || !email) {
        return res.status(400).json({
          success: false,
          message: "OAuth ID and email are required",
        });
      }

      // ============================================
      // STEP 1: CHECK IF USER EXISTS BY OAUTH ID
      // ============================================
      let user = await User.findOne({
        where: { oauth_provider: "facebook", oauth_id: oauthId },
      });

      if (user) {
        await user.update({
          oauth_token: oauthToken || null,
          profile_picture: picture || null,
        });

        const token = AuthController.generateToken(user);
        return res.status(200).json({
          success: true,
          message: "Login successful",
          token,
          user: {
            id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            business_name: user.business_name,
            mobile: user.mobile,
            whmcs_client_id: user.whmcs_client_id,
          },
        });
      }

      // ============================================
      // STEP 2: CHECK IF EMAIL EXISTS
      // ============================================
      user = await User.findOne({ where: { email } });

      if (user) {
        await user.update({
          oauth_provider: "facebook",
          oauth_id: oauthId,
          oauth_token: oauthToken || null,
          profile_picture: picture || null,
        });

        const token = AuthController.generateToken(user);
        return res.status(200).json({
          success: true,
          message: "Facebook account linked successfully",
          token,
          user: {
            id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            business_name: user.business_name,
            mobile: user.mobile,
            whmcs_client_id: user.whmcs_client_id,
          },
        });
      }

      // ============================================
      // STEP 3: CREATE NEW USER IN WHMCS
      // ============================================
      const tempPassword = Math.random().toString(36).slice(-8);

      console.log("📝 Creating WHMCS client for Facebook user...");
      const whmcsResult = await WhmcsService.addClient({
        firstname: firstname || "Facebook",
        lastname: lastname || "User",
        email: email,
        password: tempPassword,
        companyname: "",
        address1: "N/A",
        city: "N/A",
        state: "N/A",
        postcode: "00000",
        country: "US",
        phonenumber: "0000000000",
      });

      if (whmcsResult.result !== "success") {
        return res.status(400).json({
          success: false,
          message: `WHMCS registration failed: ${whmcsResult.message}`,
        });
      }

      // ============================================
      // STEP 4: CREATE USER IN LOCAL DB
      // ============================================
      user = await User.create({
        email,
        firstname: firstname || "Facebook",
        lastname: lastname || "User",
        password: null,
        whmcs_client_id: whmcsResult.clientid,
        oauth_provider: "facebook",
        oauth_id: oauthId,
        oauth_token: oauthToken || null,
        profile_picture: picture || null,
        is_verified: true,
        status: "active",
      });

      const token = AuthController.generateToken(user);
      return res.status(201).json({
        success: true,
        message: "Account created with Facebook",
        token,
        user: {
          id: user.id,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          business_name: user.business_name,
          mobile: user.mobile,
          whmcs_client_id: user.whmcs_client_id,
        },
      });
    } catch (error) {
      console.error("Facebook auth error:", error);
      return res.status(500).json({
        success: false,
        message: "Facebook authentication failed: " + error.message,
      });
    }
  }

  // ============================================
  // PROFILE METHODS
  // ============================================

  static async getProfile(req, res) {
    try {
      const userId = req.user.id;

      const user = await User.findByPk(userId, {
        attributes: { exclude: ["password", "oauth_token"] },
      });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      let whmcsData = null;
      if (user.whmcs_client_id) {
        try {
          const result = await WhmcsService.getClientDetails(user.whmcs_client_id);
          if (result.result === "success") {
            whmcsData = result.client;
          }
        } catch (error) {
          console.log("Could not fetch WHMCS data");
        }
      }

      return res.status(200).json({
        success: true,
        user,
        whmcs_data: whmcsData,
      });
    } catch (error) {
      console.error("Get profile error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to get profile",
      });
    }
  }

  static async updateProfile(req, res) {
    try {
      const userId = req.user.id;
      const { firstname, lastname, business_name, mobile, address1, city, state, postcode, country } = req.body;

      const user = await User.findByPk(userId);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      // Update local DB
      await user.update({
        firstname: firstname || user.firstname,
        lastname: lastname || user.lastname,
        business_name: business_name || user.business_name,
        mobile: mobile || user.mobile,
      });

      // Update WHMCS
      if (user.whmcs_client_id) {
        try {
          await WhmcsService.updateClient(user.whmcs_client_id, {
            firstname: firstname || user.firstname,
            lastname: lastname || user.lastname,
            companyname: business_name || user.business_name,
            phonenumber: mobile || user.mobile,
            address1: address1 || undefined,
            city: city || undefined,
            state: state || undefined,
            postcode: postcode || undefined,
            country: country || undefined,
          });
        } catch (error) {
          console.log("Could not update WHMCS client");
        }
      }

      return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: {
          id: user.id,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          business_name: user.business_name,
          mobile: user.mobile,
          whmcs_client_id: user.whmcs_client_id,
        },
      });
    } catch (error) {
      console.error("Update profile error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to update profile",
      });
    }
  }

  static async changePassword(req, res) {
    try {
      const userId = req.user.id;
      const { current_password, new_password } = req.body;

      if (!current_password || !new_password) {
        return res.status(400).json({
          success: false,
          message: "Current password and new password are required",
        });
      }

      if (new_password.length < 6) {
        return res.status(400).json({
          success: false,
          message: "New password must be at least 6 characters",
        });
      }

      const user = await User.findByPk(userId);

      if (!user || !user.password) {
        return res.status(404).json({
          success: false,
          message: "User not found or no password set",
        });
      }

      const isValid = await bcrypt.compare(current_password, user.password);
      if (!isValid) {
        return res.status(400).json({
          success: false,
          message: "Current password is incorrect",
        });
      }

      const hashedPassword = await bcrypt.hash(new_password, 10);
      await user.update({ password: hashedPassword });

      if (user.whmcs_client_id) {
        try {
          await WhmcsService.updateClientPassword(user.whmcs_client_id, new_password);
        } catch (error) {
          console.log("Could not update WHMCS password");
        }
      }

      return res.status(200).json({
        success: true,
        message: "Password changed successfully",
      });
    } catch (error) {
      console.error("Change password error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to change password",
      });
    }
  }

  // ============================================
  // FORGOT & RESET PASSWORD
  // ============================================

  static async forgotPassword(req, res) {
    try {
      const { mobile } = req.body;

      if (!mobile) {
        return res.status(400).json({
          success: false,
          message: "Mobile number is required",
        });
      }

      const user = await User.findOne({ where: { mobile } });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "No account found with this mobile number",
        });
      }

      const result = await OTPService.sendOTP(mobile);

      if (!result.success) {
        return res.status(400).json({
          success: false,
          message: result.message,
        });
      }

      return res.status(200).json({
        success: true,
        message: "OTP sent to your mobile for password reset",
      });
    } catch (error) {
      console.error("Forgot password error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to send reset OTP",
      });
    }
  }

  static async resetPassword(req, res) {
    try {
      const { mobile, otp, new_password } = req.body;

      if (!mobile || !otp || !new_password) {
        return res.status(400).json({
          success: false,
          message: "Mobile, OTP, and new password are required",
        });
      }

      if (new_password.length < 6) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 6 characters",
        });
      }

      const otpVerification = await OTPService.verifyOTP(mobile, otp);
      if (!otpVerification.success) {
        return res.status(400).json({
          success: false,
          message: otpVerification.message,
        });
      }

      const user = await User.findOne({ where: { mobile } });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      const hashedPassword = await bcrypt.hash(new_password, 10);
      await user.update({ password: hashedPassword });

      if (user.whmcs_client_id) {
        try {
          await WhmcsService.updateClientPassword(user.whmcs_client_id, new_password);
        } catch (error) {
          console.log("Could not update WHMCS password");
        }
      }

      return res.status(200).json({
        success: true,
        message: "Password reset successfully",
      });
    } catch (error) {
      console.error("Reset password error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to reset password",
      });
    }
  }

  // ============================================
  // LOGOUT
  // ============================================

  static async logout(req, res) {
    try {
      return res.status(200).json({
        success: true,
        message: "Logout successful",
      });
    } catch (error) {
      console.error("Logout error:", error);
      return res.status(500).json({
        success: false,
        message: "Logout failed",
      });
    }
  }

  // ============================================
  // CHECK AUTHENTICATION
  // ============================================

  static async checkAuth(req, res) {
    try {
      const userId = req.user.id;

      const user = await User.findByPk(userId, {
        attributes: { exclude: ["password", "oauth_token"] },
      });

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "User not found",
        });
      }

      return res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      console.error("Check auth error:", error);
      return res.status(500).json({
        success: false,
        message: "Authentication check failed",
      });
    }
  }

  // ============================================
  // GET WHMCS CLIENT DATA
  // ============================================

  static async getWhmcsData(req, res) {
    try {
      const userId = req.user.id;

      const user = await User.findByPk(userId);

      if (!user || !user.whmcs_client_id) {
        return res.status(404).json({
          success: false,
          message: "WHMCS client not found for this user",
        });
      }

      const whmcsData = await WhmcsService.getClientDetails(user.whmcs_client_id);

      if (whmcsData.result !== "success") {
        return res.status(400).json({
          success: false,
          message: whmcsData.message || "Failed to fetch WHMCS data",
        });
      }

      return res.status(200).json({
        success: true,
        data: whmcsData.client,
      });
    } catch (error) {
      console.error("Get WHMCS data error:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch WHMCS data",
      });
    }
  }
}

module.exports = AuthController;