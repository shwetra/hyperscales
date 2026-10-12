"use client";

import React, { useState, useEffect } from "react";
import { FaGoogle, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
import "./Auth.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Cookies from "js-cookie";

export default function Auth() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [timer, setTimer] = useState(0);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    businessName: "",
    email: "",
    mobile: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://prodapi.hyperscales.in/api";

  // Check if user is already logged in
  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      const userData = decodeToken(token);
      if (userData) {
        router.push("/");
      }
    }
  }, []);

  const decodeToken = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error("Error decoding token:", error);
      return null;
    }
  };

  const getUserFromToken = () => {
    const token = Cookies.get("token");
    if (!token) return null;
    return decodeToken(token);
  };

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
    if (name === "otp") {
      setOtpVerified(false);
    }
  };

  const handleSendOTP = async () => {
    if (!formData.mobile || formData.mobile.length < 10) {
      toast.error("Please enter a valid mobile number");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/auth/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mobile: formData.mobile }),
      });

      const data = await response.json();

      if (data.success) {
        setOtpSent(true);
        setOtpVerified(false);
        setShowOtpInput(true);
        toast.success("OTP sent successfully to your mobile!");
        setTimer(180);
      } else {
        toast.error(data.message || "Failed to send OTP");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!formData.mobile || !formData.otp) {
      toast.error("Please enter OTP");
      return;
    }

    if (formData.otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/auth/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mobile: formData.mobile,
          otp: formData.otp,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setOtpVerified(true);
        setShowOtpInput(false);
        toast.success("OTP verified successfully!");
      } else {
        toast.error(data.message || "Invalid OTP. Please try again.");
        setOtpVerified(false);
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!formData.mobile) {
      toast.error("Mobile number is required");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`${API_URL}/auth/resend-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mobile: formData.mobile }),
      });

      const data = await response.json();

      if (data.success) {
        setOtpSent(true);
        setOtpVerified(false);
        setShowOtpInput(true);
        toast.success("OTP resent successfully!");
        setTimer(180);
      } else {
        toast.error(data.message || "Failed to resend OTP");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!otpVerified) {
      toast.error("Please verify your OTP first before creating account");
      return;
    }

    if (!formData.firstName || !formData.lastName) {
      toast.error("First name and last name are required");
      return;
    }

    if (!formData.email) {
      toast.error("Email is required");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      const signupData = {
        firstname: formData.firstName,
        lastname: formData.lastName,
        email: formData.email,
        mobile: formData.mobile,
        password: formData.password,
        business_name: formData.businessName || "",
        otp: formData.otp,
        address1: "N/A",
        city: "N/A",
        state: "N/A",
        postcode: "00000",
        country: "US",
      };

      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupData),
      });

      const data = await response.json();

      if (data.success) {
        setRegisteredUser(data.user);
        toast.success(`🎉 Welcome ${data.user.firstname}! Registration successful! Please login.`);
        
        setFormData({
          firstName: "",
          lastName: "",
          businessName: "",
          email: data.user.email,
          mobile: "",
          otp: "",
          password: "",
          confirmPassword: "",
        });
        setOtpSent(false);
        setOtpVerified(false);
        setShowOtpInput(false);
        setTimer(0);
        
        setTimeout(() => {
          setIsLogin(true);
          toast.info("Please login with your credentials");
        }, 2000);
      } else {
        toast.error(data.message || "Registration failed. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.email || !formData.password) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        Cookies.set("token", data.token, {
          expires: 7,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          path: "/",
        });

        const decodedUser = decodeToken(data.token);
        console.log("📝 Decoded Token Data:", decodedUser);

        Cookies.set("user", JSON.stringify(data.user), {
          expires: 7,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          path: "/",
        });

        toast.success(`Welcome back ${data.user.firstname}!`);

        const cartItem = localStorage.getItem("cartItem");
        let hasCartItem = false;

        if (cartItem) {
          try {
            const parsedCart = JSON.parse(cartItem);
            hasCartItem =
              parsedCart &&
              typeof parsedCart === "object" &&
              Object.keys(parsedCart).length > 0;
          } catch (error) {
            console.error("Invalid cartItem:", error);
          }
        }

        setTimeout(() => {
          if (hasCartItem) {
            router.push("/");
          } else {
            router.push("/");
          }
        }, 1500);

      } else {
        toast.error(data.message || "Invalid email or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      handleLogin(e);
    } else {
      handleSignup(e);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      firstName: "",
      lastName: "",
      businessName: "",
      email: "",
      mobile: "",
      otp: "",
      password: "",
      confirmPassword: "",
    });
    setError("");
    setSuccess("");
    setOtpSent(false);
    setOtpVerified(false);
    setShowOtpInput(false);
    setTimer(0);
    setRegisteredUser(null);
  };

  const handleSocialLogin = (provider) => {
    if (provider === "Google") {
      const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
      const redirectUri = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI || 
        `${window.location.origin}/auth/google/callback`;
      
      window.location.href = 
        `https://accounts.google.com/o/oauth2/v2/auth?` +
        `client_id=${clientId}` +
        `&redirect_uri=${redirectUri}` +
        `&response_type=code` +
        `&scope=email%20profile` +
        `&access_type=online`;
    } else if (provider === "Facebook") {
      const appId = process.env.NEXT_PUBLIC_FACEBOOK_APP_ID;
      const redirectUri = process.env.NEXT_PUBLIC_FACEBOOK_REDIRECT_URI ||
        `${window.location.origin}/auth/facebook/callback`;
      
      window.location.href = 
        `https://www.facebook.com/v12.0/dialog/oauth?` +
        `client_id=${appId}` +
        `&redirect_uri=${redirectUri}` +
        `&scope=email,public_profile`;
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Navigate to forgot password page
  const handleForgotPassword = () => {
    router.push("/change-password");
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      
      <div className="auth-wrapper">
        <div className="auth-container">
          <div className="auth-left">
            <img src="/Images/loginimage.jpeg" alt="" />
          </div>
          <div className="auth-right">
            <div className="auth-form-container">
              <div className="auth-header">
                <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
                <p>{isLogin ? "Login to your account" : "Sign up to get started"}</p>
              </div>

              <div className="auth-social">
                <button 
                  className="social-btn google-btn"
                  onClick={() => handleSocialLogin("Google")}
                  disabled={loading}
                >
                  <FaGoogle /> Google
                </button>
                <button 
                  className="social-btn facebook-btn"
                  onClick={() => handleSocialLogin("Facebook")}
                  disabled={loading}
                >
                  <FaFacebook /> Facebook
                </button>
              </div>

              <div className="auth-divider">
                <span>or {isLogin ? "login" : "sign up"} with email</span>
              </div>

              <form onSubmit={handleSubmit} className="auth-form">
                {!isLogin && (
                  <>
                    <div className="form-row">
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First Name*"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="form-input"
                        required
                        disabled={loading}
                      />
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name*"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="form-input"
                        required
                        disabled={loading}
                      />
                    </div>
                    <input
                      type="text"
                      name="businessName"
                      placeholder="Business Name (Optional)"
                      value={formData.businessName}
                      onChange={handleChange}
                      className="form-input full-width"
                      disabled={loading}
                    />
                  </>
                )}

                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input full-width"
                  required
                  disabled={loading}
                />

                {!isLogin && (
                  <>
                    <div className="mobile-otp-wrapper">
                      <input
                        type="tel"
                        name="mobile"
                        placeholder="Mobile Number *"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="form-input mobile-input"
                        required
                        disabled={loading || otpVerified}
                      />
                      {!otpVerified && (
                        <button 
                          type="button" 
                          className="send-otp-btn-right"
                          onClick={otpSent ? handleResendOTP : handleSendOTP}
                          disabled={loading || !formData.mobile || (otpSent && timer > 0)}
                        >
                          {loading ? "Sending..." : 
                           otpSent ? (timer > 0 ? `${formatTime(timer)}` : "Resend") : 
                           "Send"}
                        </button>
                      )}
                      {otpVerified && (
                        <span className="verified-badge">✓ Verified</span>
                      )}
                    </div>

                    {showOtpInput && !otpVerified && (
                      <div className="otp-verify-container">
                        <input
                          type="text"
                          name="otp"
                          placeholder="Enter 6-digit OTP"
                          value={formData.otp}
                          onChange={handleChange}
                          className="form-input otp-input"
                          maxLength="6"
                          required
                          disabled={loading || otpVerified}
                        />
                        <button 
                          type="button" 
                          className="verify-otp-btn"
                          onClick={handleVerifyOTP}
                          disabled={loading || formData.otp.length !== 6}
                        >
                          Verify
                        </button>
                      </div>
                    )}

                    {otpSent && !otpVerified && (
                      <div className="otp-status">
                        <span className="otp-sent-text">📱 OTP sent to {formData.mobile}</span>
                        {timer > 0 && (
                          <span className="otp-timer">Resend in {formatTime(timer)}</span>
                        )}
                      </div>
                    )}
                    {otpVerified && (
                      <div className="otp-verified-text">✅ OTP Verified successfully!</div>
                    )}
                  </>
                )}

                <div className="password-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password*"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-input full-width"
                    required
                    disabled={loading}
                    minLength="6"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {!isLogin && (
                  <div className="password-hint">
                    Password must be at least 6 characters
                  </div>
                )}

                {!isLogin && (
                  <div className="password-container">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm Password*"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="form-input full-width"
                      required
                      disabled={loading}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      disabled={loading}
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                )}

                {!isLogin && (
                  <div className="terms-container">
                    <input type="checkbox" id="terms" required disabled={loading} />
                    <label htmlFor="terms">
                      I agree with <span>Privacy Policy</span>,{" "}
                      <span>Terms and Conditions</span>
                    </label>
                  </div>
                )}

                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={loading || (!isLogin && !otpVerified)}
                >
                  {loading ? "Processing..." : isLogin ? "Login" : "Create Account"}
                </button>

                {!isLogin && !otpVerified && otpSent && (
                  <div className="otp-required-message">
                    ⚠️ Please verify your OTP before creating account
                  </div>
                )}
              </form>

              {/* Login Footer with Forgot Password */}
              <div className="auth-footer">
                {isLogin ? (
                  <>
                    <div className="login-footer-links">
                      <button 
                        onClick={handleForgotPassword} 
                        className="forgot-password-btn"
                        type="button"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <p>
                      Don't have an account?
                      <button 
                        onClick={toggleMode} 
                        className="toggle-btn"
                        disabled={loading}
                      >
                        Sign Up
                      </button>
                    </p>
                  </>
                ) : (
                  <p>
                    Already have an account?
                    <button 
                      onClick={toggleMode} 
                      className="toggle-btn"
                      disabled={loading}
                    >
                      Login here.
                    </button>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}