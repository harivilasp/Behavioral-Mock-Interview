import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY || "your-api-key-here"
);

const generateFeedback = async (question, transcript) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
You are an expert behavioral interview coach. Analyze the following interview response and provide detailed feedback.

Question: "${question}"

Candidate's Response: "${transcript}"

Please provide feedback in the following JSON format:

{
  "question": "The original question",
  "summary": "A 2-3 sentence summary of the candidate's response and overall performance",
  "communication": {
    "score": 1-5,
    "feedback": "Detailed feedback on communication skills, clarity, structure, etc."
  },
  "problemSolving": {
    "score": 1-5,
    "feedback": "Detailed feedback on problem-solving approach, analytical thinking, etc."
  },
  "collaboration": {
    "score": 1-5,
    "feedback": "Detailed feedback on teamwork, interpersonal skills, etc."
  },
  "leadership": {
    "score": 1-5,
    "feedback": "Detailed feedback on leadership qualities, initiative, etc."
  },
  "technicalSkills": {
    "score": 1-5,
    "feedback": "Detailed feedback on technical knowledge, relevant skills, etc."
  }
}

Scoring guide:
- 1: Poor - Significant areas for improvement
- 2: Below Average - Some positive aspects but needs work
- 3: Average - Competent but room for improvement
- 4: Above Average - Strong performance with minor areas for improvement
- 5: Excellent - Outstanding performance

Focus on providing constructive, specific feedback that would help the candidate improve. Be honest but encouraging.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse the JSON response
    try {
      const jsonText = text.replace(/```json\n?|```/g, "");
      const feedback = JSON.parse(jsonText);
      return feedback;
    } catch (parseError) {
      console.error("Error parsing JSON response:", parseError);
      console.log("Raw response:", text);

      // Fallback: return a structured response even if JSON parsing fails
      return {
        question: question,
        summary: "Unable to parse AI response. Please try again.",
        communication: {
          score: 3,
          feedback: "Unable to analyze communication skills.",
        },
        problemSolving: {
          score: 3,
          feedback: "Unable to analyze problem-solving skills.",
        },
        collaboration: {
          score: 3,
          feedback: "Unable to analyze collaboration skills.",
        },
      };
    }
  } catch (error) {
    console.error("Error generating feedback:", error);
    throw new Error(
      "Failed to generate feedback. Please check your API key and try again."
    );
  }
};

export { generateFeedback };
