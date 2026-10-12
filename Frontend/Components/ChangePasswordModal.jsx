// app/components/ChangePasswordModal.js
"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import "./ChangePasswordModal.css";

export default function ChangePasswordModal({ isOpen, onClose }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState(null);

  useEffect(() => {
    if (isOpen) {
      const token = Cookies.get("token");
      if (token) {
        try {
          const base64Url = token.split('.')[1];
          const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
          const jsonPayload = decodeURIComponent(
            atob(base64)
              .split('')
              .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
              .join('')
          );
          const decoded = JSON.parse(jsonPayload);
          if (decoded.email) {
            setEmail(decoded.email);
          }
        } catch (error) {
          console.error("Error decoding token:", error);
        }
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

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

        setMessageType("success");
        setMessage("✅ Password reset link has been sent to your email address.");
        
        setTimeout(() => {
          onClose();
          router.push("/profile");
        }, 3000);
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

        setMessageType("error");
        setMessage(data.message || "❌ Failed to send reset email. Please try again.");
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

      setMessageType("error");
      setMessage("❌ Something went wrong. Please try again.");
      console.error("Change password error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-container">
        <div className="modal-card">
          <button className="modal-close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <div className="modal-icon">
            <img width={50} src="/vercel.svg"  alt=""  />
          </div>

          <h1 className="modal-title">Change Password</h1>
          <p className="modal-subtitle">
            We'll send a password reset link to your registered email address.
          </p>

          {message && (
            <div className={`modal-message ${messageType}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="modal-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                placeholder="Enter your email address"
                className="form-input"
              />
            </div>

            <button
              type="submit"
              className="modal-submit-btn"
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

          <div className="modal-footer">
            <button
              onClick={onClose}
              className="modal-back-btn"
            >
              ← Back to Profile
            </button>
          </div>
        </div>
      </div>
    </>
  );
}