import Interview from '../models/Interview.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

/**
 * @desc    Create a new interview session
 * @route   POST /api/interviews/create
 * @access  Private
 */
export const createInterview = async (req, res, next) => {
  try {
    const { interviewType, domain, difficulty, duration } = req.body;

    const interview = await Interview.create({
      userId: req.user.id,
      interviewType,
      domain,
      difficulty,
      duration: duration || 30,
    });

    return successResponse(res, 201, 'Interview created successfully', { interview });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all interviews for a user
 * @route   GET /api/interviews/user/:userId
 * @access  Private
 */
export const getInterviewsByUser = async (req, res, next) => {
  try {
    const interviews = await Interview.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    return successResponse(res, 200, 'Interviews fetched successfully', { interviews });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single interview by ID
 * @route   GET /api/interviews/:id
 * @access  Private
 */
export const getInterviewById = async (req, res, next) => {
  try {
    const interview = await Interview.findById(req.params.id).populate('userId', 'fullName email');

    if (!interview) {
      return errorResponse(res, 404, 'Interview not found');
    }

    return successResponse(res, 200, 'Interview fetched successfully', { interview });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Start an interview (set status to InProgress)
 * @route   PUT /api/interviews/start/:id
 * @access  Private
 */
export const startInterview = async (req, res, next) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return errorResponse(res, 404, 'Interview not found');
    }

    if (interview.status !== 'Pending') {
      return errorResponse(res, 400, 'Interview has already been started or completed');
    }

    interview.status = 'InProgress';
    interview.startedAt = new Date();
    await interview.save();

    return successResponse(res, 200, 'Interview started', { interview });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Complete an interview
 * @route   PUT /api/interviews/complete/:id
 * @access  Private
 */
export const completeInterview = async (req, res, next) => {
  try {
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return errorResponse(res, 404, 'Interview not found');
    }

    if (interview.status === 'Completed') {
      return errorResponse(res, 400, 'Interview is already completed');
    }

    interview.status = 'Completed';
    interview.completedAt = new Date();
    if (req.body.overallScore !== undefined) {
      interview.overallScore = req.body.overallScore;
    }
    await interview.save();

    return successResponse(res, 200, 'Interview completed', { interview });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an interview
 * @route   DELETE /api/interviews/:id
 * @access  Private
 */
export const deleteInterview = async (req, res, next) => {
  try {
    const interview = await Interview.findByIdAndDelete(req.params.id);

    if (!interview) {
      return errorResponse(res, 404, 'Interview not found');
    }

    return successResponse(res, 200, 'Interview deleted successfully');
  } catch (error) {
    next(error);
  }
};
