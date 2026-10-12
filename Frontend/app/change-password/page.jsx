// app/forgot-password/page.js
"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import "./ChangePassword.css";

export default function ForgotPassword() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Show loading toast
    const loadingToast = toast.loading('Sending reset link...');

    try {
      const response = await fetch("https://prodapi.hyperscales.in/api/whmcs/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      // Dismiss loading toast
      toast.dismiss(loadingToast);

      if (data.success) {
        toast.success('✅ Password reset link sent to your email!', {
          duration: 5000,
          position: 'top-right',
          style: {
            background: '#10B981',
            color: '#fff',
            padding: '16px',
            borderRadius: '12px',
          },
        });
        setSubmitted(true);
      } else {
        toast.error(data.message || '❌ Failed to send reset email', {
          duration: 5000,
          position: 'top-right',
          style: {
            background: '#EF4444',
            color: '#fff',
            padding: '16px',
            borderRadius: '12px',
          },
        });
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error('❌ Something went wrong. Please try again.', {
        duration: 5000,
        position: 'top-right',
        style: {
          background: '#EF4444',
          color: '#fff',
          padding: '16px',
          borderRadius: '12px',
        },
      });
      console.error("Forgot password error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        {/* Logo */}
        <div className="forgot-password-logo">
          <img src="/Images/logo.png" alt="Logo" />
        </div>

        {!submitted ? (
          <>
            <h1 className="forgot-password-title">Forgot Password</h1>
            <p className="forgot-password-subtitle">
              Enter your email address and we'll send you a link to reset your password.
            </p>

            <form onSubmit={handleSubmit} className="forgot-password-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                  placeholder="Enter your registered email"
                  className="form-input"
                />
              </div>

              <button
                type="submit"
                className="forgot-password-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </button>
            </form>

            <div className="forgot-password-footer">
              <Link href="/auth" className="back-to-login">
                ← Back to Login
              </Link>
            </div>
          </>
        ) : (
          <div className="success-message">
            <div className="success-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h2 className="success-title">Check Your Email</h2>
            <p className="success-text">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <p className="success-text-small">
              Please check your inbox and follow the instructions to reset your password.
            </p>
            <button
              onClick={() => router.push("/auth")}
              className="success-btn"
            >
              Return to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}