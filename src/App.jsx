import React, { useState, useEffect } from "react";
import Transcript from "./components/Transcript";
import Feedback from "./components/Feedback";
import { getRandomQuestion } from "./data/questions";
import { generateFeedback } from "./services/geminiService";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [timeLeft, setTimeLeft] = useState(600);
  const [feedback, setFeedback] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (isRecording) {
      const timer = setInterval(() => {
        setTimeLeft((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isRecording]);

  const startInterview = () => {
    setCurrentQuestion(getRandomQuestion());
    setTranscript("");
    setTimeLeft(600);
    setIsRecording(true);
    setFeedback(null);
    setIsCompleted(false);
  };

  const stopRecording = () => {
    setIsRecording(false);
  };

  const submitInterview = async () => {
    if (
      !import.meta.env.VITE_GEMINI_API_KEY ||
      import.meta.env.VITE_GEMINI_API_KEY === "your-api-key-here"
    ) {
      alert("Please set your Gemini API key in the .env file to get feedback.");
      return;
    }
    if (!transcript.trim()) {
      alert("Please provide a transcript before submitting.");
      return;
    }

    setIsProcessing(true);
    try {
      const feedbackData = await generateFeedback(currentQuestion, transcript);
      setFeedback(feedbackData);
    } catch (error) {
      console.error("Failed to get feedback:", error);
      alert(
        "There was an error generating feedback. Please check the console for details."
      );
    } finally {
      setIsProcessing(false);
      setIsCompleted(true);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="container">
      <div className="card">
        <h1
          style={{
            textAlign: "center",
            marginBottom: "24px",
            color: "#1f2937",
          }}
        >
          Mock Behavioral Interview
        </h1>

        {!currentQuestion && !isCompleted && (
          <div className="controls" style={{ textAlign: "center" }}>
            <button
              className="btn"
              onClick={startInterview}
              disabled={isProcessing}
            >
              Start New Interview
            </button>
          </div>
        )}

        {!isCompleted && currentQuestion && (
          <>
            <div className="card">
              <h2 style={{ marginBottom: "16px", color: "#1f2937" }}>
                Question
              </h2>
              <div className="question">{currentQuestion}</div>
            </div>

            <div className="card">
              <div
                className="timer"
                style={{ color: timeLeft <= 60 ? "#ef4444" : "#10b981" }}
              >
                Time Remaining: {formatTime(timeLeft)}
              </div>
              {isRecording && (
                <div className="status recording">Recording in progress...</div>
              )}
            </div>

            <Transcript
              transcript={transcript}
              setTranscript={setTranscript}
              isRecording={isRecording}
            />

            <div className="controls">
              {isRecording && (
                <button className="btn btn-danger" onClick={stopRecording}>
                  Stop Recording
                </button>
              )}

              {!isRecording && (
                <button
                  className="btn"
                  onClick={submitInterview}
                  disabled={!transcript.trim() || isProcessing}
                >
                  Submit Interview
                </button>
              )}
            </div>
          </>
        )}

        {isProcessing && (
          <div className="loading">
            <div className="spinner"></div>
            <span style={{ marginLeft: "16px" }}>Generating feedback...</span>
          </div>
        )}

        {feedback && <Feedback feedback={feedback} />}

        {isCompleted && (
          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <button className="btn" onClick={startInterview}>
              Start New Interview
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
