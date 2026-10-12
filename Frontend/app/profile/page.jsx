"use client";

import React, { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Building,
  MapPin,
  Globe,
  CheckCircle,
  XCircle,
  CreditCard,
  Shield,
  Clock,
  Calendar,
  Edit,
  Save,
  X,
  Camera,
  Briefcase,
  Home,
  Smartphone,
  Award,
  Users,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import Cookies from "js-cookie";

export default function ProfilePage() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = Cookies.get("token");

        if (!token) {
          throw new Error("No authentication token found");
        }

        const response = await fetch(
          "https://prodapi.hyperscales.in/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error("Session expired. Please login again.");
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        if (result.success) {
          setProfileData({
            user: result.user,
            whmcs_data: result.whmcs_data,
          });
          setEditData(result.user || {});
        } else {
          throw new Error(result.message || "Failed to fetch profile");
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      const token = Cookies.get("adminToken");
      const response = await fetch(
        "https://prodapi.hyperscales.in/api/auth/profile",
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editData),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setProfileData((prev) => ({
            ...prev,
            user: { ...prev.user, ...editData },
          }));
          setIsEditing(false);
          alert("Profile updated successfully!");
        }
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Failed to update profile");
    }
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #eff6ff 0%, #eef2ff 50%, #f5f3ff 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '48px',
            height: '48px',
            border: '4px solid #e2e8f0',
            borderTopColor: '#3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto',
          }} />
          <p style={{ marginTop: '16px', color: '#64748b', fontWeight: '500' }}>Loading profile...</p>
          <style>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #eff6ff 0%, #eef2ff 50%, #f5f3ff 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '40px',
          maxWidth: '400px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: '#fee2e2',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}>
            <XCircle size={40} color="#ef4444" />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b', marginBottom: '8px' }}>
            Error Loading Profile
          </h2>
          <p style={{ color: '#64748b', marginBottom: '24px' }}>{error}</p>
          <button
            onClick={() => window.location.href = '/admin/login'}
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 20px rgba(59,130,246,0.4)'}
            onMouseLeave={(e) => e.target.style.boxShadow = 'none'}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (!profileData) return null;

  const { user, whmcs_data } = profileData;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #eff6ff 0%, #eef2ff 50%, #f5f3ff 100%)',
      padding: '24px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header Card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px 32px',
          marginBottom: '24px',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '24px',
          flexWrap: 'wrap',
        }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '96px',
              height: '96px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #7c3aed)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              fontWeight: '700',
              color: 'white',
              boxShadow: '0 4px 20px rgba(59,130,246,0.3)',
              flexShrink: 0,
            }}>
              {user?.firstname?.[0]?.toUpperCase()}{user?.lastname?.[0]?.toUpperCase()}
            </div>
            <button style={{
              position: 'absolute',
              bottom: '0',
              right: '0',
              background: '#3b82f6',
              padding: '8px',
              borderRadius: '50%',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 2px 10px rgba(59,130,246,0.4)',
            }}>
              <Camera size={16} />
            </button>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px',
            }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#0f172a', marginBottom: '4px' }}>
                  {user?.firstname} {user?.lastname}
                </h1>
                <p style={{ color: '#64748b', fontSize: '16px' }}>
                  {user?.business_name || 'Individual Account'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  background: user?.is_verified ? '#dcfce7' : '#fee2e2',
                  color: user?.is_verified ? '#166534' : '#991b1b',
                }}>
                  {user?.is_verified ? <CheckCircle size={16} /> : <XCircle size={16} />}
                  {user?.is_verified ? 'Verified' : 'Not Verified'}
                </span>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 16px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  background: user?.status === 'active' ? '#dcfce7' : '#f1f5f9',
                  color: user?.status === 'active' ? '#166534' : '#475569',
                }}>
                  <Shield size={16} />
                  {user?.status === 'active' ? 'Active' : user?.status || 'Inactive'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px',
          marginBottom: '24px',
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6' }}>
              #{whmcs_data?.id || user?.whmcs_client_id}
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Account ID</div>
          </div>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#8b5cf6' }}>
              {whmcs_data?.currency_code || 'INR'}
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Currency</div>
          </div>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#22c55e' }}>
              {whmcs_data?.credit || '0.00'}
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Credit Balance</div>
          </div>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
          }}>
            <div style={{
              fontSize: '24px',
              fontWeight: '700',
              color: whmcs_data?.status === 'Active' ? '#22c55e' : '#ef4444',
              textTransform: 'capitalize',
            }}>
              {whmcs_data?.status || 'N/A'}
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Status</div>
          </div>
        </div>

        {/* Main Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
        }}>
          {/* Personal Information */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={20} color="#3b82f6" />
                Personal Information
              </h2>
              <button
                onClick={() => setIsEditing(!isEditing)}
                style={{
                  color: '#3b82f6',
                  fontSize: '14px',
                  fontWeight: '600',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {isEditing ? <X size={16} /> : <Edit size={16} />}
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
            </div>

            {isEditing ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Full Name</label>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                    <input
                      type="text"
                      name="firstname"
                      value={editData.firstname || ""}
                      onChange={handleEditChange}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        outline: 'none',
                        fontSize: '14px',
                      }}
                      placeholder="First Name"
                      onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                      onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    />
                    <input
                      type="text"
                      name="lastname"
                      value={editData.lastname || ""}
                      onChange={handleEditChange}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        outline: 'none',
                        fontSize: '14px',
                      }}
                      placeholder="Last Name"
                      onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                      onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Business Name</label>
                  <input
                    type="text"
                    name="business_name"
                    value={editData.business_name || ""}
                    onChange={handleEditChange}
                    style={{
                      width: '100%',
                      marginTop: '4px',
                      padding: '8px 12px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      outline: 'none',
                      fontSize: '14px',
                    }}
                    placeholder="Business Name"
                    onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                  />
                </div>
                <button
                  onClick={handleSaveProfile}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                    color: 'white',
                    border: 'none',
                    padding: '10px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 20px rgba(59,130,246,0.4)'}
                  onMouseLeave={(e) => e.target.style.boxShadow = 'none'}
                >
                  <Save size={16} /> Save Changes
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <InfoRow icon={<User size={16} color="#94a3b8" />} label="Full Name" value={whmcs_data?.fullname || `${user?.firstname} ${user?.lastname}`} />
                <InfoRow icon={<Mail size={16} color="#94a3b8" />} label="Email" value={user?.email} />
                <InfoRow icon={<Phone size={16} color="#94a3b8" />} label="Phone" value={whmcs_data?.telephoneNumber || user?.mobile || "N/A"} />
                <InfoRow icon={<Briefcase size={16} color="#94a3b8" />} label="Business" value={whmcs_data?.companyname || user?.business_name || "N/A"} />
              </div>
            )}
          </div>

          {/* Address & Location */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} color="#3b82f6" />
              Address & Location
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <InfoRow icon={<Home size={16} color="#94a3b8" />} label="Address" value={whmcs_data?.address1 ? `${whmcs_data.address1}${whmcs_data.address2 ? `, ${whmcs_data.address2}` : ''}` : "N/A"} />
              <InfoRow icon={<MapPin size={16} color="#94a3b8" />} label="City, State" value={whmcs_data?.city || whmcs_data?.state ? `${whmcs_data.city || 'N/A'}, ${whmcs_data.state || 'N/A'}` : "N/A"} />
              <InfoRow icon={<Globe size={16} color="#94a3b8" />} label="Postal Code" value={whmcs_data?.postcode || "N/A"} />
              <InfoRow icon={<Globe size={16} color="#94a3b8" />} label="Country" value={whmcs_data?.countryname || whmcs_data?.country || "N/A"} />
              <InfoRow icon={<Smartphone size={16} color="#94a3b8" />} label="Phone (Formatted)" value={whmcs_data?.telephoneNumber || "N/A"} />
            </div>
          </div>

          {/* Account Details */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CreditCard size={20} color="#3b82f6" />
              Account Details
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <InfoRow icon={<Award size={16} color="#94a3b8" />} label="Account ID" value={`#${whmcs_data?.id || user?.whmcs_client_id}`} />
              <InfoRow icon={<Users size={16} color="#94a3b8" />} label="Currency" value={whmcs_data?.currency_code || "INR"} />
              <InfoRow icon={<Shield size={16} color="#94a3b8" />} label="Account Status" value={<span style={{ color: whmcs_data?.status === 'Active' ? '#22c55e' : '#ef4444', fontWeight: '600' }}>{whmcs_data?.status || "N/A"}</span>} />
              <InfoRow icon={<DollarSign size={16} color="#94a3b8" />} label="Credit Balance" value={<span style={{ color: '#3b82f6', fontWeight: '600' }}>{whmcs_data?.credit || '0.00'} {whmcs_data?.currency_code || 'INR'}</span>} />
              <InfoRow icon={<TrendingUp size={16} color="#94a3b8" />} label="Tax Exempt" value={whmcs_data?.taxexempt ? "Yes" : "No"} />
            </div>
          </div>

          {/* Recent Activity */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)',
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={20} color="#3b82f6" />
              Recent Activity
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <InfoRow icon={<Calendar size={16} color="#94a3b8" />} label="Last Login" value={whmcs_data?.lastlogin_datetime ? new Date(whmcs_data.lastlogin_datetime).toLocaleString() : "Never"} />
              <InfoRow icon={<Globe size={16} color="#94a3b8" />} label="IP Address" value={whmcs_data?.lastlogin_ipaddress || "N/A"} />
              <InfoRow icon={<Calendar size={16} color="#94a3b8" />} label="Account Created" value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"} />
              <InfoRow icon={<Clock size={16} color="#94a3b8" />} label="Last Updated" value={user?.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : "N/A"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Component
const InfoRow = ({ icon, label, value }) => (
  <div style={{
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '8px 0',
    borderBottom: '1px solid #f1f5f9',
  }}>
    <div style={{ marginTop: '2px' }}>{icon}</div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <p style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', margin: 0 }}>
        {label}
      </p>
      <p style={{ fontSize: '14px', color: '#0f172a', fontWeight: '500', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {value}
      </p>
    </div>
  </div>
);