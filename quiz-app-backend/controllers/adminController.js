const Question = require('../models/Question');
const Result = require('../models/Result');

// @desc    Get aggregated admin dashboard statistics
// @route   GET /api/admin/stats
// @access  Admin
exports.getAdminStats = async (req, res) => {
  try {
    const [
      totalQuestions,
      totalResults,
      categoriesBreakdown,
      categoryQuizBreakdown,
      uniqueUsers,
      recentResults,
    ] = await Promise.all([
      Question.countDocuments(),
      Result.countDocuments(),
      Question.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Result.aggregate([
        {
          $group: {
            _id: '$category',
            attempts: { $sum: 1 },
            avgScore: { $avg: '$percentage' },
          },
        },
        { $sort: { attempts: -1 } },
      ]),
      Result.distinct('userId'),
      Result.find().sort({ createdAt: -1 }).limit(10),
    ]);

    const avgOverallScore =
      categoryQuizBreakdown.length > 0
        ? Math.round(
            categoryQuizBreakdown.reduce((acc, curr) => acc + (curr.avgScore || 0), 0) /
              categoryQuizBreakdown.length
          )
        : 0;

    res.status(200).json({
      success: true,
      data: {
        totalQuestions,
        totalQuizzesTaken: totalResults,
        uniqueUsersCount: uniqueUsers.length,
        totalCategories: categoriesBreakdown.length,
        avgOverallScore,
        categoriesBreakdown,
        categoryQuizBreakdown,
        recentResults,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
