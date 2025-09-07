import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { getAuthInfo } from "../../utils/auth";
import { motion } from "framer-motion";

export default function AdminLoginPage() {
  const [user_email, setEmail] = useState("");
  const [user_password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post("http://localhost:8000/user/login", { user_email, user_password }, { withCredentials: true });
      const info = getAuthInfo();
      if (String(info?.role || "").toLowerCase().includes("admin")) navigate("/admin/quotes", { replace: true });
      else navigate("/", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Admin login failed");
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 1rem",
    position: "relative",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "500px",
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "2rem",
    padding: "3.5rem",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    position: "relative",
    overflow: "hidden",
  };

  const titleStyle = {
    fontSize: "2.5rem",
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
    marginBottom: "2.5rem",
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
  };

  const buttonStyle = {
    width: "100%",
    background: loading 
      ? "linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)" 
      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    padding: "1.25rem 2rem",
    borderRadius: "1rem",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: loading ? "not-allowed" : "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: loading 
      ? "none" 
      : "0 8px 25px 0 rgba(102, 126, 234, 0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    marginBottom: "1.5rem",
  };

  const errorStyle = {
    background: "linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))",
    color: "#dc2626",
    padding: "1rem",
    borderRadius: "1rem",
    fontSize: "0.875rem",
    fontWeight: "500",
    marginBottom: "1.5rem",
    border: "1px solid rgba(239, 68, 68, 0.2)",
    textAlign: "center",
  };

  const linksStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "0.875rem",
    marginTop: "1.5rem",
  };

  const linkStyle = {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "500",
    transition: "all 0.3s ease",
    padding: "0.5rem 1rem",
    borderRadius: "0.5rem",
  };

  return (
    <div style={containerStyle}>
      {/* Animated background elements */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "15%",
          width: "200px",
          height: "200px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
          filter: "blur(60px)",
          animation: "float 6s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          width: "150px",
          height: "150px",
          background: "rgba(255, 255, 255, 0.08)",
          borderRadius: "50%",
          filter: "blur(40px)",
          animation: "float 8s ease-in-out infinite reverse",
          pointerEvents: "none",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        style={cardStyle}
      >
        {/* Premium gradient border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background: "linear-gradient(90deg, #ffd700 0%, #ffed4a 25%, #667eea 50%, #764ba2 75%, #f093fb 100%)",
            borderRadius: "2rem 2rem 0 0",
          }}
        />

        {/* Admin Crown Icon */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "1.5rem",
          }}
        >
          <div
            style={{
              fontSize: "4rem",
              marginBottom: "1rem",
              animation: "glow 2s ease-in-out infinite alternate",
            }}
          >
            👑
          </div>
        </div>

        {/* Header */}
        <h1 style={titleStyle}>Admin Portal</h1>
        <p style={subtitleStyle}>
          Welcome to the admin dashboard. Sign in with your administrative credentials to manage the platform
        </p>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={errorStyle}
          >
            ⚠️ {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={onSubmit}>
          <motion.input
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={inputStyle}
            type="email"
            placeholder="🔐 Admin email address"
            value={user_email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={(e) => {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.2)";
              e.target.style.background = "rgba(255, 255, 255, 1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
              e.target.style.boxShadow = "none";
              e.target.style.background = "rgba(255, 255, 255, 0.9)";
            }}
            required
          />

          <motion.input
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            style={inputStyle}
            type="password"
            placeholder="🛡️ Secure password"
            value={user_password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={(e) => {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.2)";
              e.target.style.background = "rgba(255, 255, 255, 1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
              e.target.style.boxShadow = "none";
              e.target.style.background = "rgba(255, 255, 255, 0.9)";
            }}
            required
          />

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={buttonStyle}
            disabled={loading}
            type="submit"
            whileHover={!loading ? { 
              scale: 1.02, 
              y: -3,
              boxShadow: "0 15px 35px 0 rgba(102, 126, 234, 0.6)"
            } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
          >
            {loading ? (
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
                Authenticating...
              </>
            ) : (
              <>
                <span>⚡</span>
                Enter Admin Portal
              </>
            )}
          </motion.button>
        </form>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={linksStyle}
        >
          <Link
            to="/"
            style={linkStyle}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(102, 126, 234, 0.1)";
              e.target.style.color = "#5046e5";
              e.target.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#667eea";
              e.target.style.transform = "translateY(0)";
            }}
          >
            🏠 Back to Site
          </Link>
          <Link
            to="/login"
            style={linkStyle}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(102, 126, 234, 0.1)";
              e.target.style.color = "#5046e5";
              e.target.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#667eea";
              e.target.style.transform = "translateY(0)";
            }}
          >
            👤 User Login
          </Link>
        </motion.div>

        {/* Security Notice */}
        <div
          style={{
            marginTop: "2rem",
            padding: "1.5rem",
            background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))",
            borderRadius: "1rem",
            border: "1px solid rgba(102, 126, 234, 0.2)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>🛡️</div>
          <p
            style={{
              fontSize: "0.875rem",
              color: "#6b7280",
              margin: 0,
              fontWeight: "500",
            }}
          >
            This is a secure admin area. All access is monitored and logged.
          </p>
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes glow {
          0% { text-shadow: 0 0 5px rgba(255, 215, 0, 0.5); }
          100% { text-shadow: 0 0 20px rgba(255, 215, 0, 0.8), 0 0 30px rgba(255, 215, 0, 0.6); }
        }

        @media (max-width: 768px) {
          .container {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
}