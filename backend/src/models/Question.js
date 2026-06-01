import mongoose from 'mongoose';

/**
 * Question Schema
 * Stores interview questions, answers, and evaluations
 */
const questionSchema = new mongoose.Schema(
  {
    interviewId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Interview',
      required: [true, 'Interview ID is required'],
    },
    question: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
    },
    answer: {
      type: String,
      default: null,
      trim: true,
    },
    evaluation: {
      type: String,
      default: null,
    },
    score: {
      type: Number,
      min: 0,
      max: 10,
      default: null,
    },
  },
  { timestamps: true }
);

const Question = mongoose.model('Question', questionSchema);
export default Question;
