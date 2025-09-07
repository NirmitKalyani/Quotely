import React, { useState, useEffect } from "react";
import { fetchReports, markReportDone, deleteQuote } from "../../api";
import { motion } from "framer-motion";

export default function AdminReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const load = async () => {
    try {
      const data = await fetchReports();
      setReports(data);
    } catch (error) {
      console.error("Failed to load reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleMarkDone = async (id) => {
    setProcessingId(id);
    try {
      await markReportDone(id);
      load(); 
    } catch (error) {
      console.error("Failed to mark report as done:", error);
    } finally {
      setProcessingId(null);
    }
  };

  const handleDeleteQuote = async (reportId, quoteId) => {
    if (
      !quoteId ||
      !window.confirm(
        "Are you sure you want to delete this quote permanently? This action cannot be undone."
      )
    ) {
      return;
    }

    setDeletingId(reportId);
    try {
      console.log(quoteId)
      
      await deleteQuote(quoteId);
      
      await markReportDone(reportId);
      
      load();
    } catch (error) {
      console.error("Failed to delete quote and update report:", error);
    } finally {
      setDeletingId(null);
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

  const reportCardStyle = {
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
    justifyContent: "center",
    gap: "0.5rem",
    textDecoration: "none",
    minWidth: '180px', 
  };

  const pendingButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    color: "white",
    boxShadow: "0 4px 15px 0 rgba(245, 158, 11, 0.4)",
  };

  
  const deleteButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
    color: "white",
    boxShadow: "0 4px 15px 0 rgba(239, 68, 68, 0.4)",
  };

  const resolvedButtonStyle = {
    ...buttonBaseStyle,
    background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
    color: "white",
    boxShadow: "0 4px 15px 0 rgba(34, 197, 94, 0.4)",
    cursor: "default",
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

  const priorityIndicatorStyle = (priority) => {
    const colors = {
      high: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
      medium: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      low: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
      default: "linear-gradient(135deg, #6b7280 0%, #4b5563 100%)",
    };
    
    return {
      position: "absolute",
      left: 0,
      top: 0,
      bottom: 0,
      width: "4px",
      background: colors[priority] || colors.default,
      borderRadius: "0 0.5rem 0.5rem 0",
    };
  };

  const getStatusBadge = (done) => {
    if (done) {
      return {
        background: "linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(22, 163, 74, 0.1))",
        color: "#16a34a",
        padding: "0.25rem 0.75rem",
        borderRadius: "9999px",
        fontSize: "0.75rem",
        fontWeight: "600",
        border: "1px solid rgba(34, 197, 94, 0.2)",
      };
    } else {
      return {
        background: "linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1))",
        color: "#d97706",
        padding: "0.25rem 0.75rem",
        borderRadius: "9999px",
        fontSize: "0.75rem",
        fontWeight: "600",
        border: "1px solid rgba(245, 158, 11, 0.2)",
      };
    }
  };


  if (loading) {
    // Return loading spinner (unchanged)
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
              Loading reports...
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

  const pendingReports = reports.filter(r => !r.report_review_flag && r.report_quote_id?.quote_isActive);
  const resolvedReports = reports.filter(r => r.report_review_flag || !r.report_quote_id?.quote_isActive);


  return (
    <div style={containerStyle}>
      <div style={mainContentStyle}>
        {/* --- HEADER (unchanged) --- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={headerStyle}
        >
          <h1 style={titleStyle}>
            🚨 Reports Dashboard
          </h1>
          <p style={subtitleStyle}>
            Monitor and resolve user reports to maintain platform quality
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
                  background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "block",
                }}
              >
                {pendingReports.length}
              </span>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "#6b7280",
                  fontWeight: "500",
                  marginTop: "0.5rem",
                }}
              >
                ⏳ Pending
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
                  background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "block",
                }}
              >
                {resolvedReports.length}
              </span>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "#6b7280",
                  fontWeight: "500",
                  marginTop: "0.5rem",
                }}
              >
                ✅ Resolved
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
                {reports.length}
              </span>
              <div
                style={{
                  fontSize: "0.875rem",
                  color: "#6b7280",
                  fontWeight: "500",
                  marginTop: "0.5rem",
                }}
              >
                📊 Total
              </div>
            </div>
          </div>
        </motion.div>

        {/* --- EMPTY STATE (unchanged) --- */}
        {reports.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={emptyStateStyle}
          >
            <div style={{ fontSize: "4rem", marginBottom: "1.5rem", opacity: "0.6" }}>🎉</div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "600", color: "#374151", marginBottom: "1rem" }}>
              All Clear!
            </h2>
            <p style={{ color: "#6b7280", fontSize: "1rem", marginBottom: "2rem", lineHeight: "1.6" }}>
              No reports to review at the moment. Your community is running smoothly!
            </p>
          </motion.div>
        ) : (
          <div>
           
            {pendingReports.length > 0 && (
              <div style={{ marginBottom: "3rem" }}>
                <h2
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    color: "#374151",
                    marginBottom: "1.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  ⏳ Pending Reports
                </h2>
                {pendingReports.map((report, index) => (
                  <motion.div
                    key={report._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.1 * index,
                      ease: [0.4, 0, 0.2, 1]
                    }}
                    style={reportCardStyle}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.25)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.1)";
                    }}
                  >
                    <div style={priorityIndicatorStyle("medium")} />
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "4px",
                        background: "linear-gradient(90deg, #f59e0b 0%, #d97706 100%)",
                        borderRadius: "1.5rem 1.5rem 0 0",
                      }}
                    />

                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                      {/* --- Report Info --- */}
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                          <span style={getStatusBadge(false)}>⏳ Pending</span>
                          <span style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                            {new Date(report.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <div style={{ marginBottom: "1rem" }}>
                          <p style={{ fontSize: "1rem", fontWeight: "600", color: "#374151", marginBottom: "0.5rem" }}>
                            Quote ID: <span style={{ fontFamily: "monospace", background: "rgba(102, 126, 234, 0.1)", padding: "0.25rem 0.5rem", borderRadius: "0.25rem" }}>
                              {report.report_quote_id?._id || "N/A"}
                            </span>
                          </p>
                          <p style={{ fontSize: "0.875rem", color: "#6b7280", lineHeight: "1.6" }}>
                            <strong>Reason:</strong> {report.report_description}
                          </p>
                        </div>
                        
                        {/* Display the reported quote */}
                        {report.report_quote_id?.quote_description && (
                          <div
                            style={{
                              padding: "1rem",
                              background: "linear-gradient(135deg, rgba(239, 240, 245, 0.5), rgba(228, 229, 235, 0.5))",
                              borderRadius: "0.75rem",
                              border: "1px solid rgba(0, 0, 0, 0.05)",
                            }}
                          >
                            <p style={{ fontSize: "0.9rem", color: "#374151", fontStyle: "italic", margin: 0 }}>
                              "{report.report_quote_id.quote_description}"
                            </p>
                          </div>
                        )}
                      </div>
                      
                      {/* --- Action Buttons --- */}
                      <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end", flexWrap: 'wrap' }}>
                        <motion.button
                          style={pendingButtonStyle}
                          onClick={() => handleMarkDone(report._id)}
                          disabled={processingId === report._id || deletingId === report._id}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {processingId === report._id ? "Processing..." : (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
                              </svg>
                              Mark as Resolved
                            </>
                          )}
                        </motion.button>

                        <motion.button
                          style={deleteButtonStyle}
                          onClick={() => handleDeleteQuote(report._id, report.report_quote_id?._id)}
                          disabled={deletingId === report._id || processingId === report._id}
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {deletingId === report._id ? "Deleting..." : (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                                <path fillRule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
                              </svg>
                              Delete Quote
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
            
            {/* --- Resolved Reports Section (unchanged) --- */}
            {resolvedReports.length > 0 && (
              <div>
                <h2
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "600",
                    color: "#374151",
                    marginBottom: "1.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  ✅ Resolved Reports
                </h2>
                {resolvedReports.map((report, index) => (
                  <motion.div
                    key={report._id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.1 * index,
                      ease: [0.4, 0, 0.2, 1]
                    }}
                    style={{
                      ...reportCardStyle,
                      opacity: 0.7,
                    }}
                  >
                    <div style={priorityIndicatorStyle("low")} />
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "4px",
                        background: "linear-gradient(90deg, #22c55e 0%, #16a34a 100%)",
                        borderRadius: "1.5rem 1.5rem 0 0",
                      }}
                    />

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "2rem" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                          <span style={getStatusBadge(true)}>
                            ✅ Resolved
                          </span>
                          <span style={{ fontSize: "0.875rem", color: "#6b7280" }}>
                            {new Date(report.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        
                        <div style={{ marginBottom: "1rem" }}>
                          <p style={{ fontSize: "1rem", fontWeight: "600", color: "#374151", marginBottom: "0.5rem" }}>
                            Quote ID: <span style={{ fontFamily: "monospace", background: "rgba(102, 126, 234, 0.1)", padding: "0.25rem 0.5rem", borderRadius: "0.25rem" }}>
                              {report.report_quote_id?._id || "N/A"}
                            </span>
                          </p>
                          <p style={{ fontSize: "0.875rem", color: "#6b7280", lineHeight: "1.6" }}>
                            <strong>Reason:</strong> {report.report_quote_id.quote_description}
                          </p>
                        </div>
                      </div>
                      
                      <div style={resolvedButtonStyle}>
                        <span>✅</span>
                        Resolved
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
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