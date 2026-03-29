import React, { useState } from "react";
import { useLocation, useHistory } from "react-router-dom";
import Popup from "../components/Popup/Popup.js";
import About from "../pages/Posts/About.js";

import HelpOutlineOutlinedIcon from "@material-ui/icons/HelpOutlineOutlined";
import FeedbackOutlinedIcon from "@material-ui/icons/FeedbackOutlined";
import IconButton from "@material-ui/core/IconButton";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";

const styles = {
  pageContainer: {
    minHeight: '100vh',
    backgroundColor: '#F6F6F6',
    display: 'flex',
    flexDirection: 'column',
  },

  navbarTop: {
    backgroundColor: '#1976D2',
    padding: '12px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    zIndex: 2,
  },

  navbarBottom: {
    backgroundColor: '#FFFFFF',
    padding: '12px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #E0E0E0',
    zIndex: 1,
  },

  navLeft: {
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },

  navIcon: {
    height: '40px',
  },

  navUser: {
    color: '#FFFFFF',
    fontSize: '14px',
    fontWeight: 500,
  },

  navButton: {
    backgroundColor: 'transparent',
    border: '1px solid #1976D2',
    color: '#1976D2',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 500,
    transition: 'all 0.2s',
  },

  navIcons: {
    display: 'flex',
    gap: '8px',
  },

  contentWrapper: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    padding: '40px 20px',
  },

  container: {
    width: '100%',
    maxWidth: '900px',
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '40px 30px',
    textAlign: 'center',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  },

  celebrationIcon: {
    width: '110px',
    marginBottom: '20px',
  },

  header: {
    fontSize: '30px',
    fontWeight: 700,
    color: '#2C3E50',
    marginBottom: '12px',
  },

  subtitle: {
    fontSize: '18px',
    color: '#546E7A',
    marginBottom: '6px',
  },

  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '20px',
    margin: '35px 0',
  },

  statCard: {
    backgroundColor: '#FAFAFA',
    borderRadius: '12px',
    padding: '22px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    transition: 'all 0.2s',
  },

  statTitle: {
    fontSize: '13px',
    color: '#78909C',
    fontWeight: 600,
    marginBottom: '10px',
    textTransform: 'uppercase',
  },

  statValue: {
    fontSize: '34px',
    color: '#1976D2',
    fontWeight: 700,
  },

  buttonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    maxWidth: '400px',
    margin: '30px auto 0',
  },

  actionButton: {
    backgroundColor: '#1976D2',
    color: '#FFFFFF',
    border: 'none',
    borderRadius: '8px',
    padding: '14px',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },

  secondaryButton: {
    backgroundColor: '#FFFFFF',
    color: '#1976D2',
    border: '2px solid #1976D2',
    borderRadius: '8px',
    padding: '14px',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },

  feedbackContainer: {
    padding: '24px',
    maxWidth: '500px',
  },

  feedbackTitle: {
    fontSize: '22px',
    fontWeight: 600,
    marginBottom: '16px',
  },

  thankYouMessage: {
    textAlign: 'center',
    padding: '20px',
  },
};

const CompletionPage = () => {
  const location = useLocation();
  const history = useHistory();

  const stats = location.state?.lessonStats || {
    totalQuestions: 0,
    accuracyPercentage: 0,
    hintsUsed: 0,
    timeSpentInMinutes: 0,
  };

  const lessonName = location.state?.lessonName || "Unknown Lesson";
  const lessonTopics = location.state?.lessonTopics || "";

  const [showHelpPopup, setShowHelpPopup] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const toggleHelpPopup = () => setShowHelpPopup(prev => !prev);

  const toggleFeedbackPopup = () => {
    setShowFeedback(prev => !prev);
    if (showFeedback) {
      setFeedbackText("");
      setFeedbackSubmitted(false);
    }
  };

  const submitFeedback = () => {
    console.log("Feedback submitted:", feedbackText);
    setFeedbackSubmitted(true);
  };

  const goHome = () => history.push("/");

  return (
    <div style={styles.pageContainer}>
      
      {/* TOP NAV */}
      <nav style={styles.navbarTop}>
        <div style={styles.navLeft} onClick={goHome}>
          <img
            src={`${process.env.PUBLIC_URL}/static/images/icons/oatutor-logo.png`}
            alt="Home"
            style={styles.navIcon}
          />
        </div>
        <div style={styles.navUser}>student</div>
      </nav>

      {/* SECOND NAV */}
      <nav style={styles.navbarBottom}>
        <button style={styles.navButton} onClick={() => history.goBack()}>
          ← Back
        </button>

        <div style={styles.navIcons}>
          <IconButton onClick={toggleHelpPopup}>
            <HelpOutlineOutlinedIcon />
          </IconButton>

          <IconButton onClick={toggleFeedbackPopup}>
            <FeedbackOutlinedIcon />
          </IconButton>
        </div>
      </nav>

      {/* CONTENT */}
      <div style={styles.contentWrapper}>
        <main style={styles.container}>
          <img
            src={`${process.env.PUBLIC_URL}/static/images/icons/oatutoricon.png`}
            alt="icon"
            style={styles.celebrationIcon}
          />

          <h1 style={styles.header}>
            Well Done! You've Completed the Lesson!
          </h1>

          <h2 style={styles.subtitle}>
            {lessonName} {lessonTopics && `- ${lessonTopics}`}
          </h2>

          <h2 style={styles.subtitle}>
            You've taken a big step forward. Keep it up!
          </h2>

          <div style={styles.statsContainer}>
            <Stat label="Questions Completed" value={stats.totalQuestions} />
            <Stat label="Accuracy Rate" value={`${stats.accuracyPercentage}%`} />
            <Stat label="Hints Used" value={stats.hintsUsed} />
            <Stat label="Time Spent" value={`${stats.timeSpentInMinutes} min`} />
          </div>

          <div style={styles.buttonContainer}>
            <button style={styles.actionButton}>
              Next Lesson
            </button>

            <button style={styles.secondaryButton}>
              Review Your Answers
            </button>

            <button style={styles.secondaryButton} onClick={goHome}>
              Back To Home
            </button>
          </div>
        </main>
      </div>

      {/* HELP POPUP */}
      <Popup isOpen={showHelpPopup} onClose={toggleHelpPopup}>
        <About />
      </Popup>

      {/* FEEDBACK POPUP */}
      <Popup isOpen={showFeedback} onClose={toggleFeedbackPopup}>
        <div style={styles.feedbackContainer}>
          <h2 style={styles.feedbackTitle}>Feedback</h2>

          {feedbackSubmitted ? (
            <p style={styles.thankYouMessage}>
              Thank you for your feedback!
            </p>
          ) : (
            <>
              <TextField
                label="Let us know what went wrong"
                multiline
                fullWidth
                rows={5}
                variant="outlined"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
              />

              <Button
                variant="contained"
                color="primary"
                style={{ marginTop: '12px', width: '100%' }}
                onClick={submitFeedback}
                disabled={!feedbackText}
              >
                Submit
              </Button>
            </>
          )}
        </div>
      </Popup>
    </div>
  );
};

const Stat = ({ label, value }) => (
  <div style={styles.statCard}>
    <h3 style={styles.statTitle}>{label}</h3>
    <h3 style={styles.statValue}>{value}</h3>
  </div>
);

export default CompletionPage;