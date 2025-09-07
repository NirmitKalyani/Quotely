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

  return (
    <div className="flex items-center justify-center min-height-with-navbar">
      <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35 }} className="w-full max-w-md card p-8">
        <h1 className="text-2xl font-bold mb-2">Admin Portal 🔐</h1>
        <p className="opacity-70 mb-6">Sign in with your admin credentials.</p>
        {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-3">
          <input className="input w-full" type="email" placeholder="Admin email" value={user_email} onChange={(e)=>setEmail(e.target.value)} required />
          <input className="input w-full" type="password" placeholder="Password" value={user_password} onChange={(e)=>setPassword(e.target.value)} required />
          <button className="btn w-full disabled:opacity-50" disabled={loading}>{loading ? "Signing in..." : "Enter Admin"}</button>
        </form>
        <div className="flex items-center justify-between mt-6 text-sm">
          <Link className="underline opacity-80 hover:opacity-100" to="/">Back to site</Link>
          <Link className="underline opacity-80 hover:opacity-100" to="/login">User login</Link>
        </div>
      </motion.div>
    </div>
  );
}
