import React from "react";
import { Navigate } from "react-router-dom";
import { getAuthInfo } from "../../utils/auth";

export default function RequireRole({ role, children }) {
  const info = getAuthInfo();
  const r = String(info?.role || "").toLowerCase();
  const need = String(role || "").toLowerCase();
  const ok = r === need || r.includes(need);
  if (!ok) {
    if (r.includes("admin")) return <Navigate to="/admin/quotes" replace />;
    return <Navigate to="/" replace />;
  }
  return children;
}
