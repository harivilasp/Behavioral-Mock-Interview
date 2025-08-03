import React, { useState, useEffect, useRef } from "react";

const Transcript = ({ transcript, setTranscript, isRecording }) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [manualInput, setManualInput] = useState(transcript);

  useEffect(() => {
    // Initialize speech recognition
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();

      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = "en-US";

      recognitionInstance.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        const newTranscript = transcript + finalTranscript;
        setTranscript(newTranscript);
        setManualInput(newTranscript);
      };

      recognitionInstance.onerror = (event) => {
        if (event.error === "no-speech") {
          alert(
            "No speech was detected. Please check your microphone and try again."
          );
        } else {
          console.error("Speech recognition error:", event.error);
        }
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    }
  }, []);

  useEffect(() => {
    if (isRecording && recognition) {
      startListening();
    } else if (!isRecording && recognition) {
      stopListening();
    }
  }, [isRecording, recognition]);

  const startListening = () => {
    if (recognition) {
      recognition.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
    }
  };

  const handleManualInputChange = (e) => {
    const value = e.target.value;
    setManualInput(value);
    setTranscript(value);
  };

  const clearTranscript = () => {
    setTranscript("");
    setManualInput("");
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: "16px", color: "#1f2937" }}>Your Answer</h2>

      <div style={{ marginBottom: "16px" }}>
        <button
          className={`mic-button ${isListening ? "recording" : ""}`}
          onClick={isListening ? stopListening : startListening}
          disabled={!recognition}
          title={isListening ? "Stop Recording" : "Start Recording"}
        >
          {isListening ? "⏹️" : "🎤"}
        </button>

        <div style={{ textAlign: "center", marginTop: "8px" }}>
          {isListening ? (
            <div className="status recording">
              <span className="pulsing-dot"></span>Listening...
            </div>
          ) : (
            <div>Click the microphone to start voice recording</div>
          )}
        </div>
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label
          htmlFor="transcript"
          style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}
        >
          Or type your answer manually:
        </label>
        <textarea
          id="transcript"
          className="transcript"
          value={manualInput}
          onChange={handleManualInputChange}
          placeholder="Type your answer here or use voice recording above..."
          rows={8}
        />
      </div>

      <div style={{ textAlign: "center" }}>
        <button className="btn btn-secondary" onClick={clearTranscript}>
          Clear Answer
        </button>
      </div>
    </div>
  );
};

export default Transcript;
