import React from "react";
import { motion } from "framer-motion";

export default function Comment({ comment }) {
  const commentStyle = {
    background: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "blur(15px)",
    borderRadius: "1rem",
    padding: "1.5rem",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    borderLeft: "4px solid transparent",
    borderImage: "linear-gradient(135deg, #667eea, #764ba2) 1",
    position: "relative",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  };

  const headerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "0.75rem",
  };

  const authorStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontWeight: "600",
    color: "#374151",
    fontSize: "0.875rem",
  };

  const avatarStyle = {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: "0.875rem",
    fontWeight: "600",
  };

  const dateStyle = {
    fontSize: "0.75rem",
    color: "#9ca3af",
    fontWeight: "400",
  };

  const textStyle = {
    color: "#4b5563",
    lineHeight: "1.6",
    fontSize: "0.875rem",
  };

  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map(word => word.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      return "Today";
    } else if (diffDays === 2) {
      return "Yesterday";
    } else if (diffDays <= 7) {
      return `${diffDays - 1} days ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  return (
    <motion.div
      style={commentStyle}
      whileHover={{
        scale: 1.02,
        y: -2,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)";
        e.currentTarget.style.borderLeft = "4px solid #667eea";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderLeft = "4px solid transparent";
      }}
    >
      {/* Subtle Background Pattern */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "60px",
          height: "60px",
          background: "linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))",
          borderRadius: "50%",
          transform: "translate(20px, -20px)",
          pointerEvents: "none",
        }}
      />

      {/* Comment Header */}
      <div style={headerStyle}>
        <div style={authorStyle}>
          <div style={avatarStyle}>
            {getInitials(comment?.comment_user_id?.user_name || "Anonymous")}
          </div>
          <div>
            <div style={{ fontWeight: "600", fontSize: "0.875rem" }}>
              {comment?.comment_user_id?.user_name || "Anonymous User"}
            </div>
            <div style={dateStyle}>
              {formatDate(comment.createdAt)}
            </div>
          </div>
        </div>
        
        {/* Status Badge */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.1))",
            color: "#16a34a",
            padding: "0.25rem 0.75rem",
            borderRadius: "9999px",
            fontSize: "0.75rem",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
          }}
        >
          <span style={{ fontSize: "0.625rem" }}>●</span>
          New
        </div>
      </div>

      {/* Comment Text */}
      <p style={textStyle}>
        {comment.comment_description}
      </p>

      {/* Engagement Actions */}
      {/* <div
        style={{
          marginTop: "1rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          paddingTop: "1rem",
          borderTop: "1px solid rgba(229, 231, 235, 0.3)",
        }}
      >
        <button
          style={{
            background: "transparent",
            border: "none",
            color: "#9ca3af",
            fontSize: "0.75rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
            padding: "0.25rem 0.5rem",
            borderRadius: "0.5rem",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#667eea";
            e.target.style.background = "rgba(102, 126, 234, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#9ca3af";
            e.target.style.background = "transparent";
          }}
        >
          <span>👍</span>
          Like
        </button>
        
        <button
          style={{
            background: "transparent",
            border: "none",
            color: "#9ca3af",
            fontSize: "0.75rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.25rem",
            padding: "0.25rem 0.5rem",
            borderRadius: "0.5rem",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#667eea";
            e.target.style.background = "rgba(102, 126, 234, 0.1)";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#9ca3af";
            e.target.style.background = "transparent";
          }}
        >
          <span>↩️</span>
          Reply
        </button>
      </div> */}
    </motion.div>
  );
}