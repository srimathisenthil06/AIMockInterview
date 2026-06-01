import Evaluation from '../models/Evaluation.js';
import Interview from '../models/Interview.js';
import { generateMockEvaluation, calculateOverallScore } from '../services/aiEvaluationService.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

/**
 * @desc    Generate AI evaluation for an interview
 * @route   POST /api/evaluation/generate
 * @access  Private
 */
export const generateEvaluation = async (req, res, next) => {
  try {
    const { interviewId } = req.body;

    if (!interviewId) {
      return errorResponse(res, 400, 'Interview ID is required');
    }

    // Verify interview exists
    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return errorResponse(res, 404, 'Interview not found');
    }

    // Check if evaluation already exists
    const existing = await Evaluation.findOne({ interviewId });
    if (existing) {
      return errorResponse(res, 409, 'Evaluation already exists for this interview');
    }

    // Generate mock AI feedback
    const evalData = generateMockEvaluation(interviewId, interview.interviewType, interview.difficulty);

    const evaluation = await Evaluation.create(evalData);

    // Update interview overall score
    const overallScore = calculateOverallScore(evalData);
    await Interview.findByIdAndUpdate(interviewId, {
      overallScore,
      status: 'Completed',
      completedAt: interview.completedAt || new Date(),
    });

    return successResponse(res, 201, 'Evaluation generated successfully', { evaluation });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get evaluation for an interview
 * @route   GET /api/evaluation/:interviewId
 * @access  Private
 */
export const getEvaluationByInterview = async (req, res, next) => {
  try {
    const evaluation = await Evaluation.findOne({ interviewId: req.params.interviewId }).populate(
      'interviewId',
      'interviewType domain difficulty status overallScore'
    );

    if (!evaluation) {
      return errorResponse(res, 404, 'Evaluation not found for this interview');
    }

    return successResponse(res, 200, 'Evaluation fetched successfully', { evaluation });
  } catch (error) {
    next(error);
  }
};
