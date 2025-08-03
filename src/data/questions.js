const behavioralQuestions = [
  "Describe a time when your project failed. What did you learn from it?",
  "Tell me about a time when you had to work with a difficult team member. How did you handle it?",
  "Describe a situation where you had to make a decision without all the information you needed.",
  "Tell me about a time when you had to learn a new technology or skill quickly.",
  "Describe a time when you had to persuade someone to see things your way.",
  "Tell me about a time when you had to handle multiple competing priorities.",
  "Describe a situation where you had to take initiative without being asked.",
  "Tell me about a time when you had to adapt to a significant change at work.",
  "Describe a time when you had to solve a complex problem with limited resources.",
  "Tell me about a time when you had to give difficult feedback to a colleague.",
  "Describe a situation where you had to work under pressure to meet a deadline.",
  "Tell me about a time when you had to lead a team through a challenging project.",
  "Describe a time when you had to resolve a conflict between team members.",
  "Tell me about a time when you had to innovate or think outside the box.",
  "Describe a situation where you had to take responsibility for a mistake.",
  "Tell me about a time when you had to mentor or coach someone.",
  "Describe a time when you had to make a decision that was unpopular.",
  "Tell me about a time when you had to work with people from different backgrounds.",
  "Describe a situation where you had to prioritize customer needs over technical preferences.",
  "Tell me about a time when you had to learn from a failure and apply those lessons.",
];

export const getRandomQuestion = () => {
  const randomIndex = Math.floor(Math.random() * behavioralQuestions.length);
  return behavioralQuestions[randomIndex];
};

export const getAllQuestions = () => {
  return [...behavioralQuestions];
};
