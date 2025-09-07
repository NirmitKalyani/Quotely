import React, { useEffect, useState } from "react";
import { addComment, fetchComments } from "../api";
import Comment from "./Comment";
import { motion } from "framer-motion";

export default function CommentSection({ quoteId }) {
  const [comment, setComment] = useState("");
  const [allComments, setAllComments] = useState([]);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const data = await fetchComments(quoteId);
      setAllComments(data);
    } catch (e) {
      console.error("Error fetching comments:", e);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quoteId]);

  const handleAdd = async () => {
    if (!comment.trim()) return;
    try {
      setSaving(true);
      await addComment(quoteId, comment);
      setComment("");
      await load();
    } finally {
      setSaving(false);
    }
  };

  const sectionStyle = {
    marginTop: "2rem",
    paddingTop: "2rem",
    borderTop: "2px solid rgba(229, 231, 235, 0.3)",
  };

  const formStyle = {
    display: "flex",
    gap: "1rem",
    marginBottom: "2rem",
    alignItems: "flex-start",
  };

  const inputStyle = {
    flex: 1,
    padding: "1rem 1.5rem",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "1rem",
    fontSize: "1rem",
    fontFamily: "'Inter', sans-serif",
    background: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    color: "#374151",
    resize: "none",
    minHeight: "50px",
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    padding: "1rem 2rem",
    borderRadius: "1rem",
    fontSize: "0.875rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 4px 15px 0 rgba(102, 126, 234, 0.4)",
    whiteSpace: "nowrap",
    minHeight: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const emptyStateStyle = {
    textAlign: "center",
    padding: "2rem",
    color: "#9ca3af",
    fontSize: "0.875rem",
    fontStyle: "italic",
    background: "rgba(249, 250, 251, 0.5)",
    borderRadius: "1rem",
    border: "2px dashed rgba(209, 213, 219, 0.5)",
  };

  const commentsContainerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  return (
    <div style={sectionStyle}>
      {/* Comment Form */}
      <div style={formStyle}>
        <textarea
          style={inputStyle}
          placeholder="Share your thoughts... ✨"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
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
          rows={3}
        />
        <motion.button
          style={{
            ...buttonStyle,
            opacity: saving ? 0.7 : 1,
            cursor: saving ? "not-allowed" : "pointer",
          }}
          disabled={saving}
          onClick={handleAdd}
          whileHover={!saving ? { scale: 1.05, y: -2 } : {}}
          whileTap={!saving ? { scale: 0.95 } : {}}
          onMouseEnter={(e) => {
            if (!saving) {
              e.target.style.boxShadow = "0 8px 25px 0 rgba(102, 126, 234, 0.6)";
            }
          }}
          onMouseLeave={(e) => {
            if (!saving) {
              e.target.style.boxShadow = "0 4px 15px 0 rgba(102, 126, 234, 0.4)";
            }
          }}
        >
          {saving ? (
            <>
              <div
                style={{
                  width: "16px",
                  height: "16px",
                  border: "2px solid rgba(255, 255, 255, 0.3)",
                  borderTop: "2px solid white",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite",
                  marginRight: "0.5rem",
                }}
              />
              Adding...
            </>
          ) : (
            <>
              <span>💬</span>
              Add Comment
            </>
          )}
        </motion.button>
      </div>

      {/* Comments List */}
      <div style={commentsContainerStyle}>
        {allComments.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            style={emptyStateStyle}
          >
            <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>💭</div>
            No comments yet. Be the first to share your thoughts!
          </motion.div>
        ) : (
          allComments.map((c, index) => (
            <motion.div
              key={c._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Comment comment={c} />
            </motion.div>
          ))
        )}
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