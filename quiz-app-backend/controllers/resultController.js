const Result = require('../models/Result');

// @desc    Submit user quiz score
// @route   POST /api/results
// @access  Authenticated User
exports.submitResult = async (req, res) => {
  try {
    const { userId, userEmail, userName, category, score, totalQuestions, timeTaken } = req.body;

    // Use auth userId if available, else body
    const effectiveUserId = req.auth?.userId || userId;
    const effectiveEmail = req.auth?.claims?.email || userEmail || 'user@example.com';

    if (!effectiveUserId || !category || score === undefined || !totalQuestions) {
      return res.status(400).json({
        success: false,
        error: 'Missing required result fields (userId, category, score, totalQuestions)',
      });
    }

    const percentage = Math.round((Number(score) / Number(totalQuestions)) * 100);

    const result = await Result.create({
      userId: effectiveUserId,
      userEmail: effectiveEmail,
      userName: userName || 'Quiz Master',
      category,
      score: Number(score),
      totalQuestions: Number(totalQuestions),
      percentage,
      timeTaken: Number(timeTaken) || 0,
    });

    res.status(201).json({
      success: true,
      message: 'Quiz result saved successfully',
      data: result,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get results for a specific user
// @route   GET /api/results/user/:userId
// @access  Authenticated User
exports.getUserResults = async (req, res) => {
  try {
    const { userId } = req.params;
    const results = await Result.find({ userId }).sort({ createdAt: -1 });

    const totalQuizzes = results.length;
    const averageScore = totalQuizzes > 0
      ? Math.round(results.reduce((acc, curr) => acc + curr.percentage, 0) / totalQuizzes)
      : 0;

    res.status(200).json({
      success: true,
      count: totalQuizzes,
      stats: {
        totalQuizzes,
        averageScore,
      },
      data: results,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get result by ID
// @route   GET /api/results/:id
// @access  Authenticated User
exports.getResultById = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, error: 'Result not found' });
    }
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
