import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import { setupTokenExpiryCheck, setupVisibilityTokenCheck } from './utils/auth';

// User pages
import HomePage from "./Pages/HomePage";
import CreateQuotePage from "./Pages/CreateQuotePage";

// Admin pages
import AdminQuotesPage from "./Pages/Admin/AdminQuotesPage";
import AdminCommentsPage from "./Pages/Admin/AdminCommentsPage";
import AdminReportsPage from "./Pages/Admin/AdminReportsPage";
import AdminProfilePage from "./Pages/Admin/AdminProfilePage";

// Auth pages
import LoginPage from "./Pages/Auth/LoginPage";
import AdminLoginPage from "./Pages/Auth/AdminLoginPage";

// Route guards
import RequireAuth from "./Components/Auth/RequireAuth";
import RequireRole from "./Components/Auth/RequireRole";
import SignupPage from "./Pages/Auth/SignupPage";

export default function App() {
  const appStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 30%, #a8edea 70%, #fed6e3 100%)",
    fontFamily: "'Inter', sans-serif",
    color: "#374151",
  };

  const mainStyle = {
    minHeight: "calc(100vh - 200px)",
    paddingTop: "100px",
    paddingBottom: "2rem",
  };

  const footerStyle = {
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    borderTop: "1px solid rgba(255, 255, 255, 0.2)",
    padding: "3rem 0 2rem",
    textAlign: "center",
    marginTop: "auto",
  };

  const footerContentStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2rem",
  };

  const footerTitleStyle = {
    fontSize: "1.5rem",
    fontWeight: "700",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "1rem",
  };

  const footerTextStyle = {
    color: "#6b7280",
    fontSize: "0.875rem",
    marginBottom: "2rem",
    lineHeight: "1.6",
  };

  const footerLinksStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "2rem",
    marginBottom: "2rem",
    flexWrap: "wrap",
  };

  const footerLinkStyle = {
    color: "#667eea",
    textDecoration: "none",
    fontSize: "0.875rem",
    fontWeight: "500",
    padding: "0.5rem 1rem",
    borderRadius: "0.5rem",
    transition: "all 0.3s ease",
  };

  const socialStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginBottom: "2rem",
  };

  const socialButtonStyle = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    textDecoration: "none",
    fontSize: "1.25rem",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 4px 15px 0 rgba(102, 126, 234, 0.3)",
  };

  const copyrightStyle = {
    color: "#9ca3af",
    fontSize: "0.75rem",
    paddingTop: "2rem",
    borderTop: "1px solid rgba(209, 213, 219, 0.3)",
  };

  useEffect(() => {
    const tokenCheckInterval = setupTokenExpiryCheck();
    
    setupVisibilityTokenCheck();
    
    return () => {
      if (tokenCheckInterval) {
        clearInterval(tokenCheckInterval);
      }
    };
  }, []);

  return (
    <div style={appStyle}>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main style={mainStyle}>
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/admin" element={<AdminLoginPage />} />

          {/* Public / User Routes */}
          <Route path="/" element={<HomePage />} />
          <Route
            path="/create"
            element={
              <RequireAuth>
                <CreateQuotePage />
              </RequireAuth>
            }
          />

          {/* Admin Routes (Protected) */}
          <Route
            path="/admin/quotes"
            element={
              <RequireAuth>
                <RequireRole role="admin">
                  <AdminQuotesPage />
                </RequireRole>
              </RequireAuth>
            }
          />
          <Route
            path="/admin/comments"
            element={
              <RequireAuth>
                <RequireRole role="admin">
                  <AdminCommentsPage />
                </RequireRole>
              </RequireAuth>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <RequireAuth>
                <RequireRole role="admin">
                  <AdminReportsPage />
                </RequireRole>
              </RequireAuth>
            }
          />
          <Route
            path="/admin/profile"
            element={
              <RequireAuth>
                <RequireRole role="admin">
                  <AdminProfilePage />
                </RequireRole>
              </RequireAuth>
            }
          />

          {/* Catch-all → redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Beautiful Footer */}
      <footer style={footerStyle}>
        <div style={footerContentStyle}>
          {/* Footer Brand */}
          <h3 style={footerTitleStyle}>✨ Quotely</h3>
          <p style={footerTextStyle}>
            Inspiring minds, one quote at a time. Share wisdom, spread positivity, and connect with a community that believes in the power of words.
          </p>

          {/* Footer Links */}
          <div style={footerLinksStyle}>
            <a
              href="/"
              style={footerLinkStyle}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(102, 126, 234, 0.1)";
                e.target.style.color = "#5046e5";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#667eea";
                e.target.style.transform = "translateY(0)";
              }}
            >
              🏠 Home
            </a>
            <a
              href="/create"
              style={footerLinkStyle}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(102, 126, 234, 0.1)";
                e.target.style.color = "#5046e5";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#667eea";
                e.target.style.transform = "translateY(0)";
              }}
            >
              ✨ Create Quote
            </a>
            <a
              href="#"
              style={footerLinkStyle}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(102, 126, 234, 0.1)";
                e.target.style.color = "#5046e5";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#667eea";
                e.target.style.transform = "translateY(0)";
              }}
            >
              📖 About
            </a>
            <a
              href="#"
              style={footerLinkStyle}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(102, 126, 234, 0.1)";
                e.target.style.color = "#5046e5";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#667eea";
                e.target.style.transform = "translateY(0)";
              }}
            >
              📞 Contact
            </a>
            <a
              href="#"
              style={footerLinkStyle}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(102, 126, 234, 0.1)";
                e.target.style.color = "#5046e5";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#667eea";
                e.target.style.transform = "translateY(0)";
              }}
            >
              🛡️ Privacy
            </a>
          </div>

          {/* Social Links */}
          <div style={socialStyle}>
            <a
              href="#"
              style={socialButtonStyle}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-3px) scale(1.1)";
                e.target.style.boxShadow = "0 8px 25px 0 rgba(102, 126, 234, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0) scale(1)";
                e.target.style.boxShadow = "0 4px 15px 0 rgba(102, 126, 234, 0.3)";
              }}
              aria-label="Twitter"
            >
              🐦
            </a>
            <a
              href="#"
              style={{
                ...socialButtonStyle,
                background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-3px) scale(1.1)";
                e.target.style.boxShadow = "0 8px 25px 0 rgba(240, 147, 251, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0) scale(1)";
                e.target.style.boxShadow = "0 4px 15px 0 rgba(240, 147, 251, 0.3)";
              }}
              aria-label="Instagram"
            >
              📷
            </a>
            <a
              href="#"
              style={{
                ...socialButtonStyle,
                background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-3px) scale(1.1)";
                e.target.style.boxShadow = "0 8px 25px 0 rgba(79, 172, 254, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0) scale(1)";
                e.target.style.boxShadow = "0 4px 15px 0 rgba(79, 172, 254, 0.3)";
              }}
              aria-label="LinkedIn"
            >
              💼
            </a>
            <a
              href="#"
              style={{
                ...socialButtonStyle,
                background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-3px) scale(1.1)";
                e.target.style.boxShadow = "0 8px 25px 0 rgba(250, 112, 154, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0) scale(1)";
                e.target.style.boxShadow = "0 4px 15px 0 rgba(250, 112, 154, 0.3)";
              }}
              aria-label="Email"
            >
              ✉️
            </a>
          </div>

          {/* Copyright */}
          <div style={copyrightStyle}>
            <p style={{ margin: 0 }}>
              © {new Date().getFullYear()} Quotely. Made with ❤️ for quote lovers everywhere. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Global Styles */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap');
        
        * {
          box-sizing: border-box;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        body {
          margin: 0;
          padding: 0;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #5046e5, #6d28d9);
        }

        /* Selection styles */
        ::selection {
          background: rgba(102, 126, 234, 0.2);
          color: #667eea;
        }

        /* Focus styles for accessibility */
        *:focus {
          outline: 2px solid rgba(102, 126, 234, 0.5);
          outline-offset: 2px;
        }

        /* Smooth animations */
        * {
          transition: color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
        }
      `}</style>
    </div>
  );
}