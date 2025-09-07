import React, { useEffect, useState } from "react";
import { createQuote, getAllCategories } from "../api";
import { motion } from "framer-motion";

export default function CreateQuotePage() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
    const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // Fetch categories from the database when the component mounts
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const fetchedCategories = await getAllCategories();
        setCategories(fetchedCategories);
        if (fetchedCategories.length > 0) {
          setCategory(fetchedCategories[0].category_name); // Set a default category  
        }
      } catch (e) {
        console.error("Failed to fetch categories:", e);
        setMsg("Failed to load categories. Please try again.");
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  const onCreate = async () => {
    if (!text.trim()) return;
    setSaving(true);
    setMsg("");
    try {
      await createQuote({
        quote_description: text,
        category_name: category || "default"
      });
      setText("");
      setCategory("");
      setMsg("Quote created successfully! 🎉");
    } catch (e) {
      setMsg("Failed to create quote. Please try again.");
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
    maxWidth: "600px",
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

  const textareaStyle = {
    width: "100%",
    padding: "1.5rem",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "1rem",
    fontSize: "1.125rem",
    fontFamily: "'Inter', sans-serif",
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    color: "#374151",
    resize: "none",
    minHeight: "120px",
    lineHeight: "1.6",
    marginBottom: "1.5rem",
  };

  const inputStyle = {
    width: "100%",
    padding: "1rem 1.5rem",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "1rem",
    fontSize: "1rem",
    fontFamily: "'Inter', sans-serif",
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    color: "#374151",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1rem",
    marginBottom: "2rem",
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

   const selectStyle = {
    ...inputStyle,
    padding: "1rem 1.5rem",
    appearance: "none",
    WebkitAppearance: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23667eea'%3E%3Cpath fill-rule='evenodd' d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z' clip-rule='evenodd'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 1.5rem center",
    backgroundSize: "1.2em",
  };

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
            background: "linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
            borderRadius: "2rem 2rem 0 0",
          }}
        />

        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={titleStyle}>✨ Create Quote</h1>
          <p style={subtitleStyle}>
            Share your favorite quote or create something original to inspire others
          </p>
        </div>

        {/* Form */}
        <div>
          {/* Quote Text */}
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
              💭 Your Quote
            </label>
            <textarea
              style={textareaStyle}
              placeholder="Enter your inspiring quote here... ✨"
              value={text}
              onChange={(e) => setText(e.target.value)}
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
              rows={4}
            />
          </div>

          {/* Additional Fields */}
          <div style={gridStyle}>
            {/* <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  color: "#374151",
                  marginBottom: "0.5rem",
                }}
              >
                🏷️ Category (Optional)
              </label>
              <input
                style={inputStyle}
                type="text"
                placeholder="e.g., Motivation, Life, Love..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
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
            </div> */}

            <div style={selectStyle}>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  color: "#374151",
                  marginBottom: "0.5rem",
                }}
              >
                🏷️ Category
              </label>
              {loadingCategories ? (
                <p>Loading categories...</p>
              ) : (
                <select
                  style={{...inputStyle, padding: "1rem 1rem"}}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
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
                >
                  {categories.map((cat, index) => (
                    <option key={index} value={cat.category_name}>
                      {cat.category_name}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

            {/* <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  color: "#374151",
                  marginBottom: "0.5rem",
                }}
              >
                👤 Author (Optional)
              </label>
              <input
                style={inputStyle}
                type="text"
                placeholder="Your name or quote author..."
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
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
            </div> */}
          </div>

          {/* Submit Button */}
          <motion.button
            style={buttonStyle}
            disabled={saving || !text.trim()}
            onClick={onCreate}
            whileHover={!saving && text.trim() ? { 
              scale: 1.02, 
              y: -2,
              boxShadow: "0 8px 25px 0 rgba(102, 126, 234, 0.6)"
            } : {}}
            whileTap={!saving && text.trim() ? { scale: 0.98 } : {}}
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
                Creating Magic...
              </>
            ) : (
              <>
                <span>🚀</span>
                Create Quote
              </>
            )}
          </motion.button>

          {/* Message */}
          {msg && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={msg.includes("success") ? successMessageStyle : errorMessageStyle}
            >
              {msg}
            </motion.div>
          )}
        </div>

        {/* Tips */}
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
            💡 Pro Tips
          </h3>
          <ul
            style={{
              fontSize: "0.875rem",
              color: "#6b7280",
              lineHeight: "1.6",
              paddingLeft: "1rem",
            }}
          >
            <li>Keep it concise and impactful</li>
            <li>Make it relatable and inspiring</li>
            <li>Double-check spelling and grammar</li>
            <li>Add appropriate category for better discovery</li>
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