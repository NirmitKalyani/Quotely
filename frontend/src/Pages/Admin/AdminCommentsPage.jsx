import React, { useState, useEffect } from "react";
import { fetchQuotes, fetchComments, deleteComment } from "../../api";
import { motion } from "framer-motion";

export default function AdminCommentsPage() {
  const [quotes, setQuotes] = useState([]);
  const [selected, setSelected] = useState(null);
  const [comments, setComments] = useState([]);
  const [loadingQuotes, setLoadingQuotes] = useState(true);
  const [loadingComments, setLoadingComments] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const qs = await fetchQuotes();
        setQuotes(qs);
        if (qs[0]) setSelected(qs[0]._id);
      } catch (error) {
        console.error("Failed to load quotes:", error);
      } finally {
        setLoadingQuotes(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!selected) return;
    setLoadingComments(true);
    (async () => {
      try {
        const cs = await fetchComments(selected);
        setComments(cs);
      } catch (error) {
        console.error("Failed to load comments:", error);
      } finally {
        setLoadingComments(false);
      }
    })();
  }, [selected]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this comment?")) {
      try {
        await deleteComment(id);
        const cs = await fetchComments(selected);
        setComments(cs);
      } catch (error) {
        console.error("Failed to delete comment:", error);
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

  const selectorCardStyle = {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "1.5rem",
    padding: "2rem",
    marginBottom: "2rem",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    position: "relative",
    overflow: "hidden",
  };

  const selectStyle = {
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
    outline: "none",
    appearance: "none",
    WebkitAppearance: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%23667eea'%3E%3Cpath fill-rule='evenodd' d='M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z' clip-rule='evenodd'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 1.5rem center",
    backgroundSize: "1.2em",
  };

  const commentCardStyle = {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "1.25rem",
    padding: "1.5rem",
    marginBottom: "1rem",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    overflow: "hidden",
  };

  const deleteButtonStyle = {
    background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    color: "white",
    border: "none",
    padding: "0.75rem 1.5rem",
    borderRadius: "0.75rem",
    fontSize: "0.875rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 4px 15px 0 rgba(239, 68, 68, 0.4)",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
  };

  const loadingStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "200px",
    color: "#9ca3af",
  };

  const spinnerStyle = {
    width: "32px",
    height: "32px",
    border: "3px solid rgba(102, 126, 234, 0.1)",
    borderTop: "3px solid #667eea",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "1rem",
  };

  const emptyStateStyle = {
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(20px)",
    borderRadius: "1.5rem",
    padding: "3rem 2rem",
    textAlign: "center",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  };

  const selectedQuote = quotes.find(q => q._id === selected);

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
            💬 Manage Comments
          </h1>
          <p style={subtitleStyle}>
            Review and moderate comments across all quotes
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
                {comments.length}
              </span>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "#6b7280",
                  fontWeight: "500",
                  marginTop: "0.5rem",
                }}
              >
                💬 Comments
              </div>
            </div>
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
                📝 Quotes
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quote Selector */}
        {loadingQuotes ? (
          <div style={loadingStyle}>
            <div style={spinnerStyle}></div>
            <p>Loading quotes...</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={selectorCardStyle}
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

            <div style={{ marginBottom: "1rem" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.875rem",
                  fontWeight: "600",
                  color: "#374151",
                  marginBottom: "0.5rem",
                }}
              >
                📝 Select Quote to View Comments
              </label>
            </div>

            <select
              style={selectStyle}
              value={selected || ""}
              onChange={(e) => setSelected(e.target.value)}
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
              {quotes.map((q) => (
                <option key={q._id} value={q._id}>
                  "{q.quote_description.length > 60 ? q.quote_description.substring(0, 60) + '...' : q.quote_description}"
                </option>
              ))}
            </select>

            {/* Selected Quote Display */}
            {selectedQuote && (
              <div
                style={{
                  marginTop: "1.5rem",
                  padding: "1.5rem",
                  background: "linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))",
                  borderRadius: "1rem",
                  border: "1px solid rgba(102, 126, 234, 0.1)",
                }}
              >
                <p
                  style={{
                    fontSize: "1rem",
                    color: "#374151",
                    fontStyle: "italic",
                    margin: "0",
                    lineHeight: "1.6",
                  }}
                >
                  "{selectedQuote.quote_description}"
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Comments Section */}
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {loadingComments ? (
              <div style={loadingStyle}>
                <div style={spinnerStyle}></div>
                <p>Loading comments...</p>
              </div>
            ) : comments.length === 0 ? (
              <div style={emptyStateStyle}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem", opacity: "0.6" }}>💬</div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#374151", marginBottom: "0.5rem" }}>
                  No Comments Yet
                </h3>
                <p style={{ color: "#6b7280", fontSize: "0.875rem", margin: "0" }}>
                  This quote hasn't received any comments yet.
                </p>
              </div>
            ) : (
              <div>
                {comments.map((comment, index) => (
                  <motion.div
                    key={comment._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.1 * index,
                      ease: [0.4, 0, 0.2, 1]
                    }}
                    style={commentCardStyle}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateX(5px)";
                      e.currentTarget.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.15)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateX(0)";
                      e.currentTarget.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1)";
                    }}
                  >
                    {/* Comment gradient accent */}
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "4px",
                        background: "linear-gradient(180deg, #667eea 0%, #764ba2 100%)",
                        borderRadius: "0 0.5rem 0.5rem 0",
                      }}
                    />

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                      <div style={{ flex: 1 }}>
                        <p
                          style={{
                            fontSize: "1rem",
                            color: "#374151",
                            marginBottom: "0.75rem",
                            lineHeight: "1.6",
                            fontWeight: "500",
                          }}
                        >
                          {comment.comment_description}
                        </p>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            fontSize: "0.75rem",
                            color: "#9ca3af",
                          }}
                        >
                          <span style={{ fontWeight: "500" }}>
                            👤 {comment?.comment_user_id?.user_name || "Anonymous"}
                          </span>
                          <span>•</span>
                          <span>{new Date(comment.createdAt || Date.now()).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <motion.button
                        style={deleteButtonStyle}
                        onClick={() => handleDelete(comment._id)}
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
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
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