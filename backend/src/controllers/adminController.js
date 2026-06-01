import User from '../models/User.js';
import Interview from '../models/Interview.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

/**
 * @desc    Get all users (admin only)
 * @route   GET /api/admin/users
 * @access  Admin
 */
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return successResponse(res, 200, 'Users fetched successfully', { users, total: users.length });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all interviews (admin only)
 * @route   GET /api/admin/interviews
 * @access  Admin
 */
export const getAllInterviews = async (req, res, next) => {
  try {
    const interviews = await Interview.find()
      .populate('userId', 'fullName email')
      .sort({ createdAt: -1 });
    return successResponse(res, 200, 'Interviews fetched successfully', { interviews, total: interviews.length });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a user by ID (admin only)
 * @route   DELETE /api/admin/user/:id
 * @access  Admin
 */
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    return successResponse(res, 200, 'User deleted successfully');
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete an interview by ID (admin only)
 * @route   DELETE /api/admin/interview/:id
 * @access  Admin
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
