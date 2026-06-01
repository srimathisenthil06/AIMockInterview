import mongoose from 'mongoose';

/**
 * Resume Schema
 * Stores uploaded resume data and ATS analysis results
 */
const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    resumeUrl: {
      type: String,
      required: [true, 'Resume URL is required'],
    },
    atsScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    detectedSkills: {
      type: [String],
      default: [],
    },
    missingKeywords: {
      type: [String],
      default: [],
    },
    recommendations: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
