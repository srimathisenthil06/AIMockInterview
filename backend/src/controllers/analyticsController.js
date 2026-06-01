import Interview from '../models/Interview.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

/**
 * @desc    Get dashboard analytics for a user
 * @route   GET /api/analytics/dashboard
 * @access  Private
 */
export const getDashboardAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Total interviews count
    const totalInterviews = await Interview.countDocuments({ userId });

    // Completed interviews count
    const completedInterviews = await Interview.countDocuments({ userId, status: 'Completed' });

    // Average score across completed interviews
    const avgScoreResult = await Interview.aggregate([
      { $match: { userId: userId, status: 'Completed', overallScore: { $ne: null } } },
      { $group: { _id: null, avgScore: { $avg: '$overallScore' } } },
    ]);
    const averageScore = avgScoreResult.length > 0 ? Math.round(avgScoreResult[0].avgScore) : 0;

    // Monthly progress: count of interviews per month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyProgress = await Interview.aggregate([
      { $match: { userId: userId, createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
          avgScore: { $avg: '$overallScore' },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      {
        $project: {
          _id: 0,
          year: '$_id.year',
          month: '$_id.month',
          count: 1,
          avgScore: { $round: ['$avgScore', 1] },
        },
      },
    ]);

    // Performance trend: last 5 completed interviews with scores
    const performanceTrend = await Interview.find(
      { userId, status: 'Completed', overallScore: { $ne: null } },
      { interviewType: 1, domain: 1, overallScore: 1, completedAt: 1 }
    )
      .sort({ completedAt: -1 })
      .limit(5);

    return successResponse(res, 200, 'Dashboard analytics fetched successfully', {
      totalInterviews,
      completedInterviews,
      averageScore,
      monthlyProgress,
      performanceTrend,
    });
  } catch (error) {
    next(error);
  }
};
