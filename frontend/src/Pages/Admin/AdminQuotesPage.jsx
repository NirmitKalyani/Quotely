import React, { useEffect, useState } from "react";
import { fetchQuotes, updateQuote, deleteQuote } from "../../api";
import { motion } from "framer-motion";

export default function AdminQuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [editId, setEditId] = useState(null);
  const [newText, setNewText] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const data = await fetchQuotes();
      setQuotes(data);
    } catch (error) {
      console.error("Failed to load quotes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpdate = async (id) => {
    try {
      await updateQuote(id, { quote_description: newText });
      setEditId(null);
      setNewText("");
      load();
    } catch (error) {
      console.error("Failed to update quote:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this quote?")) {
      try {
        await deleteQuote(id);
        load();
      } catch (error) {
        console.error("Failed to delete quote:", error);
      }
    }
  };

  const containerStyle = {
    minHeight: "calc(100vh - 100px)",
    paddingTop: "120px",
    paddingBottom: "3rem",
  };

  const headerStyle = {
    textAlign: "center",
    marginBottom: "3rem",
    padding: "0 1rem",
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
    lineHeight: "1.2",
  };

  const subtitleStyle = {
    fontSize: "1.125rem",
    color: "#6b7280",
    fontWeight: "400",
    marginBottom: "2rem",
  };

  const mainContentStyle = {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "0 1rem",
  };

  const cardStyle = {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "1.5rem",
    padding: "2rem",
    marginBottom: "1.5rem",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    overflow: "hidden",
  };

  const quoteTextStyle = {
    fontSize: "1.125rem",
    lineHeight: "1.6",
    color: "#374151",
    marginBottom: "1.5rem",
    fontFamily: "'Inter', sans-serif",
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
    marginBottom: "1rem",
    outline: "none",
    resize: "vertical",
    minHeight: "80px",
  };

  const buttonBaseStyle = {
    padding: "0.75rem 1.5rem",
    borderRadius: "0.75rem",
    border: "none",
    fontSize: "0.875rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    textDecoration: "none",
  };

  const editButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    color: "white",
    boxShadow: "0 4px 15px 0 rgba(59, 130, 246, 0.4)",
  };

  const saveButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
    color: "white",
    boxShadow: "0 4px 15px 0 rgba(34, 197, 94, 0.4)",
  };

  const deleteButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    color: "white",
    boxShadow: "0 4px 15px 0 rgba(239, 68, 68, 0.4)",
  };

  const cancelButtonStyle = {
    ...buttonBaseStyle,
    background: "rgba(255, 255, 255, 0.8)",
    color: "#6b7280",
    border: "1px solid rgba(255, 255, 255, 0.5)",
  };

  const actionsStyle = {
    display: "flex",
    gap: "0.75rem",
    alignItems: "center",
    flexWrap: "wrap",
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

  const emptyStateStyle = {
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    borderRadius: "1.5rem",
    padding: "4rem 2rem",
    textAlign: "center",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={mainContentStyle}>
          <div style={loadingStyle}>
            <div style={spinnerStyle}></div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ fontSize: "1.125rem", fontWeight: "500" }}
            >
              Loading quotes...
            </motion.p>
          </div>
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
      <div style={mainContentStyle}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={headerStyle}
        >
          <h1 style={titleStyle}>
            👑 Manage Quotes
          </h1>
          <p style={subtitleStyle}>
            Review, edit, and manage all quotes in your platform
          </p>
          
          {/* Stats */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "2rem",
              marginTop: "2rem",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                background: "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(15px)",
                borderRadius: "1rem",
                padding: "1.5rem 2rem",
                textAlign: "center",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                minWidth: "120px",
              }}
            >
              <span
                style={{
                  fontSize: "2rem",
                  fontWeight: "700",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "block",
                }}
              >
                {quotes.length}
              </span>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "#6b7280",
                  fontWeight: "500",
                  marginTop: "0.5rem",
                }}
              >
                📝 Total Quotes
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        {quotes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={emptyStateStyle}
          >
            <div style={{ fontSize: "4rem", marginBottom: "1.5rem", opacity: "0.6" }}>📚</div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "600", color: "#374151", marginBottom: "1rem" }}>
              No Quotes Yet
            </h2>
            <p style={{ color: "#6b7280", fontSize: "1rem", marginBottom: "2rem", lineHeight: "1.6" }}>
              There are no quotes to manage at the moment.
            </p>
          </motion.div>
        ) : (
          <div>
            {quotes.map((quote, index) => (
              <motion.div
                key={quote._id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.1 * index,
                  ease: [0.4, 0, 0.2, 1]
                }}
                style={cardStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.1)";
                }}
              >
                {/* Gradient border */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "4px",
                    background: "linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
                    borderRadius: "1.5rem 1.5rem 0 0",
                  }}
                />

                {/* Quote Content */}
                {editId === quote._id ? (
                  <div>
                    <textarea
                      style={inputStyle}
                      value={newText}
                      onChange={(e) => setNewText(e.target.value)}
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
                    <div style={actionsStyle}>
                      <motion.button
                        style={saveButtonStyle}
                        onClick={() => handleUpdate(quote._id)}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onMouseEnter={(e) => {
                          e.target.style.boxShadow = "0 8px 25px 0 rgba(34, 197, 94, 0.6)";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.boxShadow = "0 4px 15px 0 rgba(34, 197, 94, 0.4)";
                        }}
                      >
                        <span>💾</span>
                        Save
                      </motion.button>
                      <motion.button
                        style={cancelButtonStyle}
                        onClick={() => {
                          setEditId(null);
                          setNewText("");
                        }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>❌</span>
                        Cancel
                      </motion.button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p style={quoteTextStyle}>
                      "{quote.quote_description}"
                    </p>
                    
                    {/* Quote metadata */}
                    {(quote.quote_user_id.user_name) && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                          marginBottom: "1.5rem",
                          paddingBottom: "1rem",
                          borderBottom: "1px solid rgba(229, 231, 235, 0.5)",
                          fontSize: "0.875rem",
                          color: "#6b7280",
                        }}
                      >
                        {quote.quote_user_id.user_name && (
                          <span style={{ fontWeight: "500" }}>
                            👤 {quote.quote_user_id.user_name}
                          </span>
                        )}
                        {quote.category && (
                          <span
                            style={{
                              background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))",
                              color: "#667eea",
                              padding: "0.25rem 0.75rem",
                              borderRadius: "9999px",
                              fontSize: "0.75rem",
                              fontWeight: "500",
                            }}
                          >
                            🏷️ {quote.category}
                          </span>
                        )}
                      </div>
                    )}

                    <div style={actionsStyle}>
                      <motion.button
                        style={editButtonStyle}
                        onClick={() => {
                          setEditId(quote._id);
                          setNewText(quote.quote_description);
                        }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onMouseEnter={(e) => {
                          e.target.style.boxShadow = "0 8px 25px 0 rgba(59, 130, 246, 0.6)";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.boxShadow = "0 4px 15px 0 rgba(59, 130, 246, 0.4)";
                        }}
                      >
                        <span>✏️</span>
                        Edit
                      </motion.button>
                      <motion.button
                        style={deleteButtonStyle}
                        onClick={() => handleDelete(quote._id)}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onMouseEnter={(e) => {
                          e.target.style.boxShadow = "0 8px 25px 0 rgba(239, 68, 68, 0.6)";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.boxShadow = "0 4px 15px 0 rgba(239, 68, 68, 0.4)";
                        }}
                      >
                        <span>🗑️</span>
                        Delete
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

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