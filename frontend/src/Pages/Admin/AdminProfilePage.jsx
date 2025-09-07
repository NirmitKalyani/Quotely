import React, { useState, useEffect, useCallback } from "react";
import { fetchAdminProfile, updateAdminProfile } from "../../api";
import { motion } from "framer-motion";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState({ 
    user_name: "", 
    user_email: "", 
    password: "" 
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await fetchAdminProfile();
      setProfile({ ...data, password: "" });
      console.log("Profile loaded:", data); // Fixed: log the actual data
    } catch (error) {
      console.error("Failed to load profile:", error);
      setMessage("Failed to load profile data");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]); // Fixed: added load to dependencies

  const handleUpdate = async () => {
    // Fixed: Check the correct field names
    if (!profile.user_name || !profile.user_email) {
      setMessage("Name and email are required");
      setMessageType("error");
      return;
    }

    setSaving(true);
    setMessage("");
    try {
      await updateAdminProfile(profile);
      setMessage("Profile updated successfully!");
      setMessageType("success");
      // Fixed: Remove unnecessary reload and just clear password
      setProfile(prev => ({ ...prev, password: "" }));
    } catch (error) {
      console.error("Failed to update profile:", error);
      setMessage("Failed to update profile. Please try again.");
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  const containerStyle = {
    minHeight: "calc(100vh - 100px)",
    paddingTop: "120px",
    paddingBottom: "3rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const cardStyle = {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "2rem",
    padding: "3rem",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    width: "100%",
    maxWidth: "500px",
    margin: "0 1rem",
    position: "relative",
    overflow: "hidden",
  };

  const titleStyle = {
    fontSize: "2rem",
    fontWeight: "700",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "0.5rem",
    textAlign: "center",
  };

  const subtitleStyle = {
    color: "#6b7280",
    textAlign: "center",
    marginBottom: "2rem",
    fontSize: "1rem",
    lineHeight: "1.6",
  };

  const inputStyle = {
    width: "100%",
    padding: "1.25rem 1.5rem",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "1rem",
    fontSize: "1rem",
    fontFamily: "'Inter', sans-serif",
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    color: "#374151",
    marginBottom: "1.5rem",
    outline: "none",
  };

  const buttonStyle = {
    width: "100%",
    background: saving 
      ? "linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)" 
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    padding: "1.25rem 2rem",
    borderRadius: "1rem",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: saving ? "not-allowed" : "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: saving 
      ? "none" 
      : "0 4px 15px 0 rgba(102, 126, 234, 0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    marginTop: "1rem",
  };

  const messageStyle = {
    textAlign: "center",
    marginTop: "1rem",
    padding: "1rem",
    borderRadius: "1rem",
    fontSize: "0.875rem",
    fontWeight: "500",
  };

  const successMessageStyle = {
    ...messageStyle,
    background: "linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.1))",
    color: "#16a34a",
    border: "1px solid rgba(34, 197, 94, 0.2)",
  };

  const errorMessageStyle = {
    ...messageStyle,
    background: "linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))",
    color: "#dc2626",
    border: "1px solid rgba(239, 68, 68, 0.2)",
  };

  const loadingStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "400px",
    color: "#9ca3af",
  };

  const spinnerStyle = {
    width: "48px",
    height: "48px",
    border: "4px solid rgba(102, 126, 234, 0.1)",
    borderTop: "4px solid #667eea",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "1rem",
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={loadingStyle}>
          <div style={spinnerStyle}></div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ fontSize: "1.125rem", fontWeight: "500" }}
          >
            Loading profile...
          </motion.p>
        </div>
        
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: "200px",
          height: "200px",
          background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          right: "15%",
          width: "150px",
          height: "150px",
          background: "linear-gradient(135deg, rgba(240, 147, 251, 0.1), rgba(245, 87, 108, 0.1))",
          borderRadius: "50%",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        style={cardStyle}
      >
        {/* Gradient border top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, #ffd700 0%, #ffed4a 25%, #667eea 50%, #764ba2 75%, #f093fb 100%)",
            borderRadius: "2rem 2rem 0 0",
          }}
        />

        {/* Crown Icon */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              fontSize: "3rem",
              marginBottom: "1rem",
            }}
          >
            👑
          </div>
        </div>

        {/* Header */}
        <h1 style={titleStyle}>Admin Profile</h1>
        <p style={subtitleStyle}>
          Manage your administrator account settings and credentials
        </p>

        {/* Form */}
        <div>
          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#374151",
                marginBottom: "0.5rem",
              }}
            >
              👤 Full Name
            </label>
            <motion.input
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              style={inputStyle}
              type="text"
              placeholder="Enter your full name"
              value={profile.user_name || ""}
              onChange={(e) => setProfile({ ...profile, user_name: e.target.value })}
              onFocus={(e) => {
                e.target.style.borderColor = "#667eea";
                e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
                e.target.style.background = "rgba(255, 255, 255, 1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
                e.target.style.boxShadow = "none";
                e.target.style.background = "rgba(255, 255, 255, 0.9)";
              }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#374151",
                marginBottom: "0.5rem",
              }}
            >
              📧 Email Address
            </label>
            <motion.input
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              style={inputStyle}
              type="email"
              placeholder="Enter your email address"
              value={profile.user_email || ""}
              onChange={(e) => setProfile({ ...profile, user_email: e.target.value })}
              onFocus={(e) => {
                e.target.style.borderColor = "#667eea";
                e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
                e.target.style.background = "rgba(255, 255, 255, 1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
                e.target.style.boxShadow = "none";
                e.target.style.background = "rgba(255, 255, 255, 0.9)";
              }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.875rem",
                fontWeight: "600",
                color: "#374151",
                marginBottom: "0.5rem",
              }}
            >
              🔒 New Password (Optional)
            </label>
            <motion.input
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              style={inputStyle}
              type="password"
              placeholder="Leave blank to keep current password"
              value={profile.password || ""}
              onChange={(e) => setProfile({ ...profile, password: e.target.value })}
              onFocus={(e) => {
                e.target.style.borderColor = "#667eea";
                e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
                e.target.style.background = "rgba(255, 255, 255, 1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
                e.target.style.boxShadow = "none";
                e.target.style.background = "rgba(255, 255, 255, 0.9)";
              }}
            />
          </div>

          {/* Update Button */}
          <motion.button
            style={buttonStyle}
            disabled={saving}
            onClick={handleUpdate}
            whileHover={!saving ? { 
              scale: 1.02, 
              y: -2,
              boxShadow: "0 8px 25px 0 rgba(102, 126, 234, 0.6)"
            } : {}}
            whileTap={!saving ? { scale: 0.98 } : {}}
          >
            {saving ? (
              <>
                <div
                  style={{
                    width: "20px",
                    height: "20px",
                    border: "2px solid rgba(255, 255, 255, 0.3)",
                    borderTop: "2px solid white",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                  }}
                />
                Updating Profile...
              </>
            ) : (
              <>
                <span>💾</span>
                Update Profile
              </>
            )}
          </motion.button>

          {/* Message */}
          {message && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={messageType === "success" ? successMessageStyle : errorMessageStyle}
            >
              {message}
            </motion.div>
          )}
        </div>

        {/* Security Notice */}
        <div
          style={{
            marginTop: "2rem",
            padding: "1.5rem",
            background: "linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))",
            borderRadius: "1rem",
            border: "1px solid rgba(102, 126, 234, 0.1)",
          }}
        >
          <h3
            style={{
              fontSize: "1rem",
              fontWeight: "600",
              color: "#374151",
              marginBottom: "0.75rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            🛡️ Security Tips
          </h3>
          <ul
            style={{
              fontSize: "0.875rem",
              color: "#6b7280",
              lineHeight: "1.6",
              paddingLeft: "1rem",
              margin: "0",
            }}
          >
            <li>Use a strong, unique password for your admin account</li>
            <li>Keep your email address updated for security notifications</li>
            <li>Never share your admin credentials with anyone</li>
          </ul>
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .container {
            padding: 0 1rem;
          }
        }
      `}</style>
    </div>
  );
}