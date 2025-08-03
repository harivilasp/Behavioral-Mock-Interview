import React from "react";

const Feedback = ({ feedback }) => {
  if (!feedback) return null;

  return (
    <div className="card">
      <h2 style={{ marginBottom: "16px", color: "#1f2937" }}>AI Feedback</h2>

      <div className="feedback">
        <h3>Question</h3>
        <p>{feedback.question}</p>
      </div>

      <div className="feedback">
        <h3>Summary</h3>
        <p>{feedback.summary}</p>
      </div>

      <div className="feedback">
        <h3>Detailed Feedback</h3>

        {feedback.communication && (
          <div className="rating">
            <span className="rating-label">Communication:</span>
            <span className="rating-score">
              {feedback.communication.score}/5
            </span>
            <p style={{ marginLeft: "16px", marginTop: "4px" }}>
              {feedback.communication.feedback}
            </p>
          </div>
        )}

        {feedback.problemSolving && (
          <div className="rating">
            <span className="rating-label">Problem Solving:</span>
            <span className="rating-score">
              {feedback.problemSolving.score}/5
            </span>
            <p style={{ marginLeft: "16px", marginTop: "4px" }}>
              {feedback.problemSolving.feedback}
            </p>
          </div>
        )}

        {feedback.collaboration && (
          <div className="rating">
            <span className="rating-label">Collaboration:</span>
            <span className="rating-score">
              {feedback.collaboration.score}/5
            </span>
            <p style={{ marginLeft: "16px", marginTop: "4px" }}>
              {feedback.collaboration.feedback}
            </p>
          </div>
        )}

        {feedback.leadership && (
          <div className="rating">
            <span className="rating-label">Leadership:</span>
            <span className="rating-score">{feedback.leadership.score}/5</span>
            <p style={{ marginLeft: "16px", marginTop: "4px" }}>
              {feedback.leadership.feedback}
            </p>
          </div>
        )}

        {feedback.technicalSkills && (
          <div className="rating">
            <span className="rating-label">Technical Skills:</span>
            <span className="rating-score">
              {feedback.technicalSkills.score}/5
            </span>
            <p style={{ marginLeft: "16px", marginTop: "4px" }}>
              {feedback.technicalSkills.feedback}
            </p>
          </div>
        )}
      </div>

      <div className="status completed">
        Interview completed! Review your feedback above.
      </div>
    </div>
  );
};

export default Feedback;
