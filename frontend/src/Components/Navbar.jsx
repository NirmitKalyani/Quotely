import React, { useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { getAuthInfo, logoutClientOnly } from "../utils/auth";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const info = useMemo(() => getAuthInfo(), [document.cookie]);

  const isAdmin = String(info?.role || "").toLowerCase().includes("admin");
  const authed = !!info?.isAuthed;

  const userLinks = [
    { path: "/", label: "Home", icon: "🏠" },
    { path: "/create", label: "Create Quote", icon: "✨" },
  ];
  const adminLinks = [
    { path: "/admin/quotes", label: "Quotes", icon: "💬" },
    { path: "/admin/comments", label: "Comments", icon: "💭" },
    { path: "/admin/reports", label: "Reports", icon: "📊" },
    { path: "/admin/profile", label: "Profile", icon: "👤" },
  ];

  const handleLogout = () => {
    logoutClientOnly();
    isAdmin ? navigate("/") : navigate("/");
  };

  const navVariants = {
    hidden: { y: -100 },
    visible: { y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const menuVariants = {
    hidden: { 
      height: 0, 
      opacity: 0,
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    visible: { 
      height: "auto", 
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.3 }
    })
  };

  return (
    <motion.nav 
      className="navbar-container"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="navbar-content">
        <div className="navbar-inner">
          {/* Brand */}
          <Link to="/" className="navbar-brand">
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              Quotely ✨
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-desktop">
            <div className="navbar-links">
              {(isAdmin ? adminLinks : userLinks).map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => 
                    `navbar-link ${isActive ? 'navbar-link-active' : ''}`
                  }
                >
                  <motion.div
                    className="navbar-link-content"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <span className="navbar-link-icon">{link.icon}</span>
                    <span className="navbar-link-text">{link.label}</span>
                  </motion.div>
                </NavLink>
              ))}
            </div>

            <div className="navbar-actions">
              {!authed ? (
                <div className="navbar-auth-buttons">
                  <Link to="/login" className="btn btn-secondary">
                    <motion.div
                      className="btn-content"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 0 }}
                    >
                      🚪 Login
                    </motion.div>
                  </Link>
                  {/* <Link to="/admin" className="btn btn-primary">
                    <motion.div
                      className="btn-content"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 0 }}
                    >
                      🔐 Admin
                    </motion.div>
                  </Link> */}
                </div>
              ) : (
                <motion.button
                  onClick={handleLogout}
                  className="btn btn-logout"
                  whileHover={{ 
                    y: -2,
                    boxShadow: "0 8px 25px rgba(239, 68, 68, 0.2)" 
                  }}
                  whileTap={{ y: 0 }}
                >
                  🚪 Logout
                </motion.button>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <motion.button
            className="navbar-mobile-toggle"
            onClick={() => setOpen(!open)}
            whileTap={{ scale: 0.95 }}
          >
            <div className="hamburger">
              <motion.span
                className="hamburger-line"
                animate={{ 
                  rotate: open ? 45 : 0, 
                  y: open ? 6 : 0 
                }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="hamburger-line"
                animate={{ opacity: open ? 0 : 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="hamburger-line"
                animate={{ 
                  rotate: open ? -45 : 0, 
                  y: open ? -6 : 0 
                }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="navbar-mobile-menu"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <div className="navbar-mobile-content">
              <div className="navbar-mobile-links">
                {(isAdmin ? adminLinks : userLinks).map((link, index) => (
                  <motion.div
                    key={link.path}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    custom={index}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) => 
                        `navbar-mobile-link ${isActive ? 'navbar-mobile-link-active' : ''}`
                      }
                      onClick={() => setOpen(false)}
                    >
                      <span className="navbar-mobile-link-icon">{link.icon}</span>
                      <span className="navbar-mobile-link-text">{link.label}</span>
                    </NavLink>
                  </motion.div>
                ))}

                <div className="navbar-mobile-divider" />

                {!authed ? (
                  <div className="navbar-mobile-auth">
                    <motion.div
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      custom={userLinks.length}
                    >
                      <Link
                        to="/login"
                        className="btn btn-secondary btn-full"
                        onClick={() => setOpen(false)}
                      >
                        🚪 Login
                      </Link>
                    </motion.div>
                    {/* <motion.div
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      custom={userLinks.length + 1}
                    >
                      <Link
                        to="/admin"
                        className="btn btn-primary btn-full"
                        onClick={() => setOpen(false)}
                      >
                        🔐 Admin
                      </Link>
                    </motion.div> */}
                  </div>
                ) : (
                  <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    custom={userLinks.length}
                  >
                    <button
                      onClick={() => {
                        setOpen(false);
                        handleLogout();
                      }}
                      className="btn btn-logout btn-full"
                    >
                      🚪 Logout
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .navbar-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 50;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px rgba(31, 38, 135, 0.37);
        }

        .navbar-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 1.5rem;
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-brand {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 2rem;
          font-weight: 700;
          font-family: 'Poppins', sans-serif;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .navbar-desktop {
          display: none;
          align-items: center;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .navbar-desktop {
            display: flex;
          }
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .navbar-link {
          text-decoration: none;
          color: #52525b;
          font-weight: 500;
          border-radius: 1rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .navbar-link-content {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          position: relative;
          z-index: 1;
        }

        .navbar-link:hover .navbar-link-content {
          color: #667eea;
        }

        .navbar-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .navbar-link:hover::before,
        .navbar-link-active::before {
          opacity: 1;
        }

        .navbar-link-active {
          color: #667eea !important;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
        }

        .navbar-link-active .navbar-link-content {
          color: #667eea;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
        }

        .navbar-auth-buttons {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: 1rem;
          font-weight: 500;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .btn-content {
          position: relative;
          z-index: 1;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-primary:hover {
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
          transform: translateY(-2px);
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.9);
          color: #667eea;
          border: 2px solid rgba(102, 126, 234, 0.2);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.1);
        }

        .btn-secondary:hover {
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.2);
          transform: translateY(-2px);
        }

        .btn-logout {
          background: rgba(255, 255, 255, 0.9);
          color: #667eea;
          border: 2px solid rgba(102, 126, 234, 0.2);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.1);
          transition: all 0.3s ease;
        }

        .btn-logout:hover {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
          border-color: transparent;
        }

        .btn-full {
          width: 100%;
        }

        .navbar-mobile-toggle {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 0.75rem;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          backdrop-filter: blur(10px);
        }

        @media (min-width: 768px) {
          .navbar-mobile-toggle {
            display: none;
          }
        }

        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 4px;
          align-items: center;
          justify-content: center;
        }

        .hamburger-line {
          width: 24px;
          height: 2px;
          background: linear-gradient(90deg, #667eea, #764ba2);
          border-radius: 1px;
          transform-origin: center;
        }

        .navbar-mobile-menu {
          display: block;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          overflow: hidden;
        }

        @media (min-width: 768px) {
          .navbar-mobile-menu {
            display: none;
          }
        }

        .navbar-mobile-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1.5rem;
        }

        .navbar-mobile-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .navbar-mobile-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.5rem;
          text-decoration: none;
          color: #52525b;
          font-weight: 500;
          border-radius: 1rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .navbar-mobile-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .navbar-mobile-link:hover::before,
        .navbar-mobile-link-active::before {
          opacity: 1;
        }

        .navbar-mobile-link-active {
          color: #667eea;
        }

        .navbar-mobile-link-icon,
        .navbar-mobile-link-text {
          position: relative;
          z-index: 1;
        }

        .navbar-mobile-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.2), transparent);
          margin: 1rem 0;
        }

        .navbar-mobile-auth {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        /* Custom scrollbar for mobile menu */
        .navbar-mobile-content::-webkit-scrollbar {
          width: 4px;
        }

        .navbar-mobile-content::-webkit-scrollbar-track {
          background: transparent;
        }

        .navbar-mobile-content::-webkit-scrollbar-thumb {
          background: rgba(102, 126, 234, 0.3);
          border-radius: 2px;
        }

        .navbar-mobile-content::-webkit-scrollbar-thumb:hover {
          background: rgba(102, 126, 234, 0.5);
        }

        /* Focus states for accessibility */
        .navbar-link:focus,
        .btn:focus,
        .navbar-mobile-link:focus {
          outline: 2px solid #667eea;
          outline-offset: 2px;
        }

        /* Improve text rendering */
        .navbar-brand,
        .navbar-link,
        .btn {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Reduce motion for users who prefer it */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </motion.nav>
  );
}