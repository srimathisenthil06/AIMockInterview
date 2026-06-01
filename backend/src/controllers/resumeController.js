import path from 'path';
import Resume from '../models/Resume.js';
import { successResponse, errorResponse } from '../utils/apiResponse.js';

/**
 * @desc    Upload a resume
 * @route   POST /api/resume/upload
 * @access  Private
 */
export const uploadResume = async (req, res, next) => {
  try {
    // File is attached by multer middleware
    const resumeUrl = `/uploads/${req.file.filename}`;

    // Mock ATS analysis — replace with real parser in production
    const mockAtsScore = Math.floor(Math.random() * 30) + 60; // 60–90
    const mockDetectedSkills = ['JavaScript', 'Node.js', 'React', 'MongoDB', 'REST APIs'];
    const mockMissingKeywords = ['Docker', 'Kubernetes', 'CI/CD'];
    const mockRecommendations = [
      'Add quantifiable achievements to your experience section',
      'Include relevant certifications',
      'Tailor your resume keywords to the job description',
    ];

    // Remove previous resume for this user (optional: keep history)
    await Resume.findOneAndDelete({ userId: req.user.id });

    const resume = await Resume.create({
      userId: req.user.id,
      resumeUrl,
      atsScore: mockAtsScore,
      detectedSkills: mockDetectedSkills,
      missingKeywords: mockMissingKeywords,
      recommendations: mockRecommendations,
    });

    return successResponse(res, 201, 'Resume uploaded successfully', { resume });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get resume by user ID
 * @route   GET /api/resume/:userId
 * @access  Private
 */
export const getResumeByUser = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ userId: req.params.userId }).populate('userId', 'fullName email');

    if (!resume) {
      return errorResponse(res, 404, 'No resume found for this user');
    }

    return successResponse(res, 200, 'Resume fetched successfully', { resume });
  } catch (error) {
    next(error);
  }
};
