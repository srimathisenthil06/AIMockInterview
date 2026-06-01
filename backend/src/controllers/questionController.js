import Question from '../models/Question.js';
import Interview from '../models/Interview.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

/**
 * @desc    Add a question to an interview
 * @route   POST /api/questions/add
 * @access  Private
 */
export const addQuestion = async (req, res, next) => {
  try {
    const { interviewId, question, answer, evaluation, score } = req.body;

    if (!interviewId || !question) {
      return errorResponse(res, 400, 'Interview ID and question are required');
    }

    // Verify interview exists
    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return errorResponse(res, 404, 'Interview not found');
    }

    const newQuestion = await Question.create({
      interviewId,
      question,
      answer: answer || null,
      evaluation: evaluation || null,
      score: score || null,
    });

    return successResponse(res, 201, 'Question added successfully', { question: newQuestion });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all questions for an interview
 * @route   GET /api/questions/interview/:interviewId
 * @access  Private
 */
export const getQuestionsByInterview = async (req, res, next) => {
  try {
    const questions = await Question.find({ interviewId: req.params.interviewId }).sort({ createdAt: 1 });
    return successResponse(res, 200, 'Questions fetched successfully', { questions });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a question (answer, evaluation, score)
 * @route   PUT /api/questions/:id
 * @access  Private
 */
export const updateQuestion = async (req, res, next) => {
  try {
    const { answer, evaluation, score } = req.body;

    const question = await Question.findByIdAndUpdate(
      req.params.id,
      { answer, evaluation, score },
      { new: true, runValidators: true }
    );

    if (!question) {
      return errorResponse(res, 404, 'Question not found');
    }

    return successResponse(res, 200, 'Question updated successfully', { question });
  } catch (error) {
    next(error);
  }
};
