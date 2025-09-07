import React, { useState, useEffect } from "react";
import CommentSection from "./CommentSection";
import { likeQuote, reportQuote, getLikesForQuote } from "../api";
import { motion } from "framer-motion";

export default function QuoteCard({ quote, hasReported, onReport, onLikeUpdate }) {
  const [showComments, setShowComments] = useState(false);
  const [likesPending, setLikesPending] = useState(false);
  const [reportPending, setReportPending] = useState(false);
  const [showReportPopup, setShowReportPopup] = useState(false);
  
  // Like state - initialize from props (quote already has like info from backend)
  const [likesCount, setLikesCount] = useState(quote.likesCount || 0);
  const [userHasLiked, setUserHasLiked] = useState(quote.userHasLiked || false);

  // Update state when quote prop changes (handles real-time updates)
  useEffect(() => {
    setLikesCount(quote.likesCount || 0);
    setUserHasLiked(quote.userHasLiked || false);
  }, [quote.likesCount, quote.userHasLiked]);

  const handleLike = async () => {
    try {
      setLikesPending(true);
      const response = await likeQuote(quote._id);
      
      // Update local state based on response
      setUserHasLiked(response.liked);
      setLikesCount(response.likesCount);
      
      // Notify parent component if callback provided
      if (onLikeUpdate) {
        onLikeUpdate(quote._id, response.likesCount, response.liked);
      }
    } catch (error) {
      console.error("Error liking quote:", error);
    } finally {
      setLikesPending(false);
    }
  };

  const handleReport = async () => {
    try {
      setReportPending(true);
      await reportQuote(quote._id, "Inappropriate");
      if (onReport) {
        onReport();
      }
    } finally {
      setReportPending(false);
      setShowReportPopup(false);
    }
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
    } else if (diffDays <= 4) {
      return `${diffDays - 1} days ago`;
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
      });
    }
  };

  const cardStyle = {
    background: "rgba(255, 255, 255, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "1.5rem",
    padding: "2rem",
    boxShadow:
      "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    overflow: "hidden",
    marginBottom: "1.5rem",
  };

  const quoteTextStyle = {
    fontSize: "1.25rem",
    lineHeight: "1.7",
    fontFamily: "'Poppins', sans-serif",
    fontWeight: "500",
    color: "#374151",
    marginBottom: "1.5rem",
    position: "relative",
    paddingLeft: "2rem",
  };

  const quoteIconStyle = {
    content: '""',
    position: "absolute",
    left: "-0.5rem",
    top: "-0.5rem",
    fontSize: "4rem",
    color: "rgba(102, 126, 234, 0.2)",
    fontFamily: "Georgia, serif",
    lineHeight: "1",
  };

  const buttonBaseStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.75rem 1.5rem",
    borderRadius: "1rem",
    border: "none",
    fontSize: "0.875rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    textDecoration: "none",
    position: "relative",
    overflow: "hidden",
  };

  const likeButtonStyle = {
    ...buttonBaseStyle,
    background: userHasLiked 
      ? "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)" // Red when liked
      : "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)", // Green when not liked
    color: "white",
    boxShadow: userHasLiked 
      ? "0 4px 15px 0 rgba(239, 68, 68, 0.4)"
      : "0 4px 15px 0 rgba(34, 197, 94, 0.4)",
  };

  const commentButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    color: "white",
    boxShadow: "0 4px 15px 0 rgba(59, 130, 246, 0.4)",
  };

  const reportButtonStyle = {
    ...buttonBaseStyle,
    background: hasReported
      ? "rgba(107, 114, 128, 0.5)"
      : "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    color: "white",
    boxShadow: hasReported ? "none" : "0 4px 15px 0 rgba(245, 158, 11, 0.4)",
    cursor: hasReported ? "not-allowed" : "pointer",
  };

  const actionsStyle = {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
  };

  const popupOverlayStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.3)",
    backdropFilter: "blur(2px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 50,
  };

  const popupContentStyle = {
    background: "rgba(255, 255, 255, 0.98)",
    borderRadius: "1rem",
    padding: "1rem",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    maxWidth: "300px",
    textAlign: "center",
    position: "relative",
  };

  const popupTitleStyle = {
    fontSize: "1.25rem",
    fontWeight: "700",
    color: "#374151",
    marginBottom: "0.75rem",
  };

  const popupMessageStyle = {
    fontSize: "0.875rem",
    color: "#6b7280",
    marginBottom: "1rem",
  };

  const popupActionsStyle = {
    display: "flex",
    gap: "0.75rem",
    justifyContent: "center",
  };

  const confirmButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    color: "white",
    boxShadow: "0 4px 15px 0 rgba(245, 158, 11, 0.4)",
    padding: "0.5rem 1rem",
  };

  const cancelButtonStyle = {
    ...buttonBaseStyle,
    background: "#e5e7eb",
    color: "#4b5563",
    padding: "0.5rem 1rem",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow =
          "0 25px 50px -12px rgba(0, 0, 0, 0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)";
      }}
    >
      {/* Gradient Border Top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background:
            "linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
          borderRadius: "1.5rem 1.5rem 0 0",
        }}
      />

      {/* Quote Icon */}
      <div style={quoteIconStyle}>"</div>

      {/* Quote Text */}
      <p style={quoteTextStyle}>
        {quote.quote_description}
        <br />
        <small style={{ color: "#6b7280", fontSize: "0.875rem" }}>
          by {quote.quote_user_id?.user_name || 'Unknown'} • {formatDate(quote.createdAt)}
        </small>
      </p>

      {/* Actions */}
      <div style={actionsStyle}>
        <motion.button
          style={likeButtonStyle}
          disabled={likesPending}
          onClick={handleLike}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onMouseEnter={(e) => {
            const shadowColor = userHasLiked 
              ? "rgba(239, 68, 68, 0.6)" 
              : "rgba(34, 197, 94, 0.6)";
            e.target.style.boxShadow = `0 8px 25px 0 ${shadowColor}`;
          }}
          onMouseLeave={(e) => {
            const shadowColor = userHasLiked 
              ? "rgba(239, 68, 68, 0.4)" 
              : "rgba(34, 197, 94, 0.4)";
            e.target.style.boxShadow = `0 4px 15px 0 ${shadowColor}`;
          }}
        >
          <span>{userHasLiked ? "❤️" : "💚"}</span>
          {likesPending ? "..." : `${userHasLiked ? 'Unlike' : 'Like'} (${likesCount})`}
        </motion.button>

        <motion.button
          style={commentButtonStyle}
          onClick={() => setShowComments((s) => !s)}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 8px 25px 0 rgba(59, 130, 246, 0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 4px 15px 0 rgba(59, 130, 246, 0.4)";
          }}
        >
          <span>💬</span>
          {showComments ? "Hide Comments" : "Comment"}
        </motion.button>

        <motion.button
          style={reportButtonStyle}
          disabled={reportPending || hasReported}
          onClick={hasReported ? undefined : () => setShowReportPopup(true)}
          whileHover={hasReported ? {} : { scale: 1.05, y: -2 }}
          whileTap={hasReported ? {} : { scale: 0.95 }}
          onMouseEnter={(e) => {
            if (!hasReported) {
              e.target.style.boxShadow = "0 8px 25px 0 rgba(245, 158, 11, 0.6)";
            }
          }}
          onMouseLeave={(e) => {
            if (!hasReported) {
              e.target.style.boxShadow = "0 4px 15px 0 rgba(245, 158, 11, 0.4)";
            }
          }}
        >
          <span>🚩</span>
          {hasReported ? "Already Reported" : "Report"}
        </motion.button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <CommentSection quoteId={quote._id} />
        </motion.div>
      )}

      {showReportPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={popupOverlayStyle}
          onClick={() => setShowReportPopup(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={popupContentStyle}
          >
            <h3 style={popupTitleStyle}>Confirm Report</h3>
            <p style={popupMessageStyle}>
              Are you sure you want to report this quote as inappropriate?
            </p>
            <div style={popupActionsStyle}>
              <motion.button
                style={cancelButtonStyle}
                onClick={() => setShowReportPopup(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Cancel
              </motion.button>
              <motion.button
                style={confirmButtonStyle}
                onClick={handleReport}
                disabled={reportPending}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {reportPending ? "Submitting..." : "Confirm"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}