/**
 * AI Evaluation Service
 * Generates mock AI feedback for interview evaluations.
 * Replace the logic here with real AI API calls (e.g., OpenAI) in production.
 */

const strengthsPool = [
  'Strong problem-solving approach',
  'Clear and concise communication',
  'Good understanding of core concepts',
  'Demonstrated confidence in answers',
  'Structured thinking and logical flow',
  'Good use of real-world examples',
  'Showed adaptability under pressure',
];

const weaknessesPool = [
  'Could improve depth of technical explanations',
  'Needs more practice with system design questions',
  'Answer pacing could be improved',
  'Some answers lacked specific examples',
  'Could demonstrate more knowledge of edge cases',
  'Needs to work on conciseness',
];

const recommendationsPool = [
  'Practice more LeetCode medium-level problems',
  'Review system design fundamentals',
  'Work on structuring answers using the STAR method',
  'Study data structures and algorithms regularly',
  'Mock interview practice will improve confidence',
  'Read about industry best practices in your domain',
  'Focus on explaining your thought process clearly',
];

/**
 * Pick N random items from an array
 */
const pickRandom = (arr, n) => {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
};

/**
 * Generate a random score within a range
 */
const randomScore = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

/**
 * Generate mock AI evaluation feedback for an interview
 * @param {string} interviewId - The interview's MongoDB ObjectId
 * @param {string} interviewType - Type of interview (Technical, HR, Behavioral)
 * @param {string} difficulty - Difficulty level
 * @returns {object} Mock evaluation data
 */
export const generateMockEvaluation = (interviewId, interviewType, difficulty) => {
  // Adjust score ranges based on difficulty
  const scoreRange = {
    Beginner: { min: 60, max: 90 },
    Intermediate: { min: 50, max: 85 },
    Advanced: { min: 40, max: 80 },
  };

  const range = scoreRange[difficulty] || { min: 50, max: 85 };

  const technicalScore = interviewType === 'Technical' ? randomScore(range.min, range.max) : randomScore(40, 70);
  const communicationScore = randomScore(range.min, range.max);
  const confidenceScore = randomScore(range.min, range.max);
  const problemSolvingScore = randomScore(range.min, range.max);

  return {
    interviewId,
    technicalScore,
    communicationScore,
    confidenceScore,
    problemSolvingScore,
    strengths: pickRandom(strengthsPool, 3),
    weaknesses: pickRandom(weaknessesPool, 2),
    recommendations: pickRandom(recommendationsPool, 3),
  };
};

/**
 * Calculate overall score from evaluation scores
 * @param {object} scores - Object with individual scores
 * @returns {number} Weighted overall score
 */
export const calculateOverallScore = ({ technicalScore, communicationScore, confidenceScore, problemSolvingScore }) => {
  const weighted =
    technicalScore * 0.35 +
    communicationScore * 0.25 +
    confidenceScore * 0.2 +
    problemSolvingScore * 0.2;
  return Math.round(weighted);
};
