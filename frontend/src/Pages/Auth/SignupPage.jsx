import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    user_password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const { user_name, user_email, user_password, confirmPassword } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    // Client-side validation
    if (user_password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    if (user_password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:8000/user/register", {
        user_name,
        user_email,
        user_password
      });
      setSuccess("Account created successfully! Redirecting to homepage...");
      setTimeout(() => {
        navigate("/", { replace: true });
      }, 2000);
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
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
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 30%, #f093fb 70%, #f5576c 100%)",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "500px",
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "2rem",
    padding: "3rem",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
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
    boxShadow: "0 4px 15px 0 rgba(102, 126, 234, 0.4)",
    marginBottom: "1.5rem",
    outline: "none",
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
      : "0 4px 15px 0 rgba(102, 126, 234, 0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    outline: "none",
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

  const successStyle = {
    background: "linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.1))",
    color: "#16a34a",
    padding: "1rem",
    borderRadius: "1rem",
    fontSize: "0.875rem",
    fontWeight: "500",
    marginBottom: "1.5rem",
    border: "1px solid rgba(34, 197, 94, 0.2)",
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
      {/* Background decorations */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "8%",
          width: "350px",
          height: "350px",
          background: "linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(118, 75, 162, 0.15))",
          borderRadius: "50%",
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "8%",
          width: "280px",
          height: "280px",
          background: "linear-gradient(135deg, rgba(240, 147, 251, 0.15), rgba(245, 87, 108, 0.15))",
          borderRadius: "50%",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "5%",
          width: "200px",
          height: "200px",
          background: "linear-gradient(135deg, rgba(167, 243, 208, 0.1), rgba(134, 239, 172, 0.1))",
          borderRadius: "50%",
          filter: "blur(50px)",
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
            background: "linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
            borderRadius: "2rem 2rem 0 0",
          }}
        />

        {/* Welcome Icon */}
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
            }}
          >
            🎉
          </div>
        </div>

        {/* Header */}
        <h1 style={titleStyle}>Join Our Community</h1>
        <p style={subtitleStyle}>
          Create your account to start discovering inspiring quotes and connect with fellow quote enthusiasts
        </p>

        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={successStyle}
          >
            {success}
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={errorStyle}
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={onSubmit}>
          <motion.input
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            style={inputStyle}
            type="text"
            name="user_name"
            placeholder="👤 Full Name"
            value={user_name}
            onChange={onChange}
            onFocus={(e) => {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
              e.target.style.background = "rgba(255, 255, 255, 1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
              e.target.style.boxShadow = "0 4px 15px 0 rgba(102, 126, 234, 0.4)";
              e.target.style.background = "rgba(255, 255, 255, 0.9)";
            }}
            required
          />

          <motion.input
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            style={inputStyle}
            type="email"
            name="user_email"
            placeholder="✉️ Email Address"
            value={user_email}
            onChange={onChange}
            onFocus={(e) => {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
              e.target.style.background = "rgba(255, 255, 255, 1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
              e.target.style.boxShadow = "0 4px 15px 0 rgba(102, 126, 234, 0.4)";
              e.target.style.background = "rgba(255, 255, 255, 0.9)";
            }}
            required
          />

          <motion.input
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            style={inputStyle}
            type="password"
            name="user_password"
            placeholder="🔒 Password (min 6 characters)"
            value={user_password}
            onChange={onChange}
            onFocus={(e) => {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
              e.target.style.background = "rgba(255, 255, 255, 1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
              e.target.style.boxShadow = "0 4px 15px 0 rgba(102, 126, 234, 0.4)";
              e.target.style.background = "rgba(255, 255, 255, 0.9)";
            }}
            required
            minLength="6"
          />

          <motion.input
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            style={inputStyle}
            type="password"
            name="confirmPassword"
            placeholder="🔐 Confirm Password"
            value={confirmPassword}
            onChange={onChange}
            onFocus={(e) => {
              e.target.style.borderColor = "#667eea";
              e.target.style.boxShadow = "0 0 0 4px rgba(102, 126, 234, 0.1)";
              e.target.style.background = "rgba(255, 255, 255, 1)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
              e.target.style.boxShadow = "0 4px 15px 0 rgba(102, 126, 234, 0.4)";
              e.target.style.background = "rgba(255, 255, 255, 0.9)";
            }}
            required
          />

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={buttonStyle}
            disabled={loading}
            type="submit"
            whileHover={!loading ? { 
              scale: 1.02, 
              y: -2,
              boxShadow: "0 8px 25px 0 rgba(102, 126, 234, 0.6)"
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
                Creating Account...
              </>
            ) : (
              <>
                <span>✨</span>
                Create Account
              </>
            )}
          </motion.button>
        </form>

        {/* Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={linksStyle}
        >
          <Link
            to="/login"
            style={linkStyle}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(102, 126, 234, 0.1)";
              e.target.style.color = "#5046e5";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#667eea";
              e.target.style.transform = "translateY(0px)";
            }}
          >
            🔑 Already have an account?
          </Link>
          {/* <Link
            to="/"
            style={linkStyle}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(102, 126, 234, 0.1)";
              e.target.style.color = "#5046e5";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#667eea";
              e.target.style.transform = "translateY(0px)";
            }}
          >
            🏠 Back Home
          </Link> */}
        </motion.div>

        {/* Password Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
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
              fontSize: "0.875rem",
              fontWeight: "600",
              color: "#374151",
              marginBottom: "0.75rem",
              textAlign: "center",
            }}
          >
            🛡️ Account Security
          </h3>
          <ul
            style={{
              fontSize: "0.75rem",
              color: "#6b7280",
              margin: 0,
              paddingLeft: "1.25rem",
              lineHeight: "1.6",
            }}
          >
            <li>Password must be at least 6 characters long</li>
            <li>Use a unique password you haven't used elsewhere</li>
            <li>Your account will be secure and your data protected</li>
          </ul>
        </motion.div>
      </motion.div>

      {/* Global Styles */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .container {
            padding: 1rem;
          }
        }

        * {
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          margin: 0;
          padding: 0;
        }
      `}</style>
    </div>
  );
}