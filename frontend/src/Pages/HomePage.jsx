import React, { useEffect, useState } from "react";
import { checkUserReportedQuote, fetchQuotes, reportQuote } from "../api";
import QuoteCard from "../Components/QuoteCard";
import { motion } from "framer-motion";

export default function HomePage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportedQuotes, setReportedQuotes] = useState({});

  useEffect(() => {
    (async function load() {
      try {
        const data = await fetchQuotes();
        setQuotes(data);

        const reportStatus = {};
        for (const quote of data) {
          try {
            const hasReported = await checkUserReportedQuote(quote._id);
            reportStatus[quote._id] = hasReported;
          } catch (error) {
            console.error(`Error checking report status for quote ${quote._id}:`, error);
            reportStatus[quote._id] = false; 
          }
        }
        setReportedQuotes(reportStatus);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleReport = async (quoteId) => {
    try {
      setReportedQuotes((prev) => ({
        ...prev,
        [quoteId]: true,
      }));
    } catch (error) {
      console.error("Error reporting quote:", error);
    }
  };

  const containerStyle = {
    minHeight: "calc(100vh - 100px)",
    paddingTop: "100px",
    paddingBottom: "3rem",
  };

  const headerStyle = {
    textAlign: "center",
    marginBottom: "3rem",
    padding: "0 1rem",
  };

  const titleStyle = {
    fontSize: "3rem",
    fontWeight: "700",
    fontFamily: "'Poppins', sans-serif",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "1rem",
    lineHeight: "1.2",
  };

  const subtitleStyle = {
    fontSize: "1.25rem",
    color: "#6b7280",
    fontWeight: "400",
    marginBottom: "2rem",
    maxWidth: "600px",
    margin: "0 auto 2rem",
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
    maxWidth: "600px",
    margin: "0 auto",
  };

  const emptyIconStyle = {
    fontSize: "4rem",
    marginBottom: "1.5rem",
    opacity: "0.6",
  };

  const emptyTitleStyle = {
    fontSize: "1.5rem",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "1rem",
  };

  const emptyTextStyle = {
    color: "#6b7280",
    fontSize: "1rem",
    marginBottom: "2rem",
    lineHeight: "1.6",
  };

  const ctaButtonStyle = {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    padding: "1rem 2rem",
    borderRadius: "1rem",
    textDecoration: "none",
    fontWeight: "500",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 4px 15px 0 rgba(102, 126, 234, 0.4)",
  };

  const quotesGridStyle = {
    display: "grid",
    gap: "2rem",
    gridTemplateColumns: "1fr",
    maxWidth: "800px",
    margin: "0 auto",
    padding: "0 1rem",
  };

  const statsStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "3rem",
    marginBottom: "3rem",
    flexWrap: "wrap",
  };

  const statItemStyle = {
    background: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "blur(15px)",
    borderRadius: "1rem",
    padding: "1.5rem 2rem",
    textAlign: "center",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    minWidth: "120px",
  };

  const statNumberStyle = {
    fontSize: "2rem",
    fontWeight: "700",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    display: "block",
  };

  const statLabelStyle = {
    fontSize: "0.875rem",
    color: "#6b7280",
    fontWeight: "500",
    marginTop: "0.5rem",
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div className="container mx-auto">
          <div style={loadingStyle}>
            <div style={spinnerStyle}></div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ fontSize: "1.125rem", fontWeight: "500" }}
            >
              Loading beautiful quotes...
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
      <div className="container mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={headerStyle}
        >
          <h1 style={titleStyle}>
            ✨ Discover Inspiration
          </h1>
          <p style={subtitleStyle}>
            Explore a curated collection of meaningful quotes that inspire, motivate, and touch your heart. Share your thoughts and connect with a community of quote lovers.
          </p>

          {/* Stats */}
          {quotes.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              style={statsStyle}
            >
              <div style={statItemStyle}>
                <span style={statNumberStyle}>{quotes.length}</span>
                <div style={statLabelStyle}>📝 Quotes</div>
              </div>
              <div style={statItemStyle}>
                <span style={statNumberStyle}>∞</span>
                <div style={statLabelStyle}>💝 Inspiration</div>
              </div>
              <div style={statItemStyle}>
                <span style={statNumberStyle}>24/7</span>
                <div style={statLabelStyle}>🌟 Available</div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Content */}
        {quotes.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={emptyStateStyle}
          >
            <div style={emptyIconStyle}>📚</div>
            <h2 style={emptyTitleStyle}>No Quotes Yet</h2>
            <p style={emptyTextStyle}>
              Be the first to share some wisdom! Create a beautiful quote and inspire others in our community.
            </p>
            <motion.a
              href="/create"
              style={ctaButtonStyle}
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 8px 25px 0 rgba(102, 126, 234, 0.6)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span>✨</span>
              Create First Quote
            </motion.a>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={quotesGridStyle}
          >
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
              >
                
                {quote.quote_isActive && <QuoteCard quote={quote} hasReported={reportedQuotes[quote._id] || false}
                  onReport={() => handleReport(quote._id)} />}
              </motion.div>
            ))}
            
            {/* Call to Action at the end */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{
                ...emptyStateStyle,
                marginTop: "2rem",
                padding: "3rem 2rem",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>💭</div>
              <h3 style={{ ...emptyTitleStyle, fontSize: "1.25rem" }}>
                Have a Quote to Share?
              </h3>
              <p style={{ ...emptyTextStyle, marginBottom: "1.5rem" }}>
                Join our community and share quotes that inspire you!
              </p>
              <motion.a
                href="/create"
                style={ctaButtonStyle}
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  boxShadow: "0 8px 25px 0 rgba(102, 126, 234, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span>✨</span>
                Add Your Quote
              </motion.a>
            </motion.div>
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