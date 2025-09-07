import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getAuthInfo } from "../../utils/auth";

export default function RequireAuth({ children }) {
  const [authState, setAuthState] = useState({ loading: true, isAuthed: false, expired: false });
  const location = useLocation();

  useEffect(() => {
    const checkAuth = () => {
      const info = getAuthInfo();
      setAuthState({
        loading: false,
        isAuthed: info.isAuthed,
        expired: info.expired || false
      });
    };

    checkAuth();

    // Set up periodic token check
    const interval = setInterval(() => {
      const info = getAuthInfo();
      if (info.expired) {
        setAuthState({
          loading: false,
          isAuthed: false,
          expired: true
        });
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, []);

  // Show loading state briefly
  if (authState.loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '200px',
        color: '#9ca3af',
        fontSize: '1rem',
        fontWeight: '500'
      }}>
        <div style={{
          width: '32px',
          height: '32px',
          border: '3px solid rgba(102, 126, 234, 0.1)',
          borderTop: '3px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginRight: '0.75rem'
        }}></div>
        Checking authentication...
      </div>
    );
  }

  if (!authState.isAuthed || authState.expired) {
    const wantsAdmin = location.pathname.startsWith("/admin");
    
    // Show expired message if token was expired
    if (authState.expired) {
      // You could show a toast notification here instead
      console.log("Session expired, redirecting to login...");
    }
    
    return <Navigate to={wantsAdmin ? "/admin" : "/login"} replace />;
  }

  return children;
}