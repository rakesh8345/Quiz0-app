const fs = require('fs');
const csv = require('csv-parser');
const Question = require('../models/Question');
const { defaultQuestions } = require('../data/seedQuestions');

// Helper to filter in-memory fallback questions
const getFallbackQuestions = (category, difficulty, limit = 50, random = false) => {
  let filtered = defaultQuestions;
  if (category && category !== 'All') {
    filtered = filtered.filter(
      (q) => q.category.toLowerCase() === category.toLowerCase()
    );
  }
  if (difficulty && difficulty !== 'All') {
    filtered = filtered.filter(
      (q) => q.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }
  if (filtered.length === 0 && category && category !== 'All') {
    filtered = defaultQuestions.filter(
      (q) => q.category.toLowerCase() === category.toLowerCase()
    );
  }
  if (filtered.length === 0) {
    filtered = defaultQuestions;
  }

  let list = [...filtered];
  if (random === 'true' || random === true) {
    list.sort(() => 0.5 - Math.random());
  }
  return list.slice(0, parseInt(limit, 10) || 10);
};

// Helper for fallback categories
const getFallbackCategories = () => {
  const catMap = {};
  defaultQuestions.forEach((q) => {
    if (!catMap[q.category]) {
      catMap[q.category] = { name: q.category, totalQuestions: 0, difficulties: new Set() };
    }
    catMap[q.category].totalQuestions++;
    catMap[q.category].difficulties.add(q.difficulty);
  });
  return Object.values(catMap).map((c) => ({
    name: c.name,
    totalQuestions: c.totalQuestions,
    difficulties: Array.from(c.difficulties),
  }));
};

// @desc    Get all questions with optional filters (category, difficulty, limit)
// @route   GET /api/questions
// @access  Public / User
exports.getAllQuestions = async (req, res) => {
  const { category, difficulty, limit = 50, random = 'false' } = req.query;

  try {
    const filter = {};

    if (category && category !== 'All') {
      filter.category = new RegExp(`^${category}$`, 'i');
    }

    if (difficulty && difficulty !== 'All') {
      filter.difficulty = difficulty;
    }

    const count = await Question.countDocuments(filter);

    if (count > 0) {
      if (random === 'true') {
        const parsedLimit = Math.min(parseInt(limit, 10) || 10, count);
        const randomQuestions = await Question.aggregate([
          { $match: filter },
          { $sample: { size: parsedLimit } },
        ]);
        return res.status(200).json({
          success: true,
          count: randomQuestions.length,
          data: randomQuestions,
        });
      }

      const questions = await Question.find(filter)
        .limit(parseInt(limit, 10))
        .sort({ createdAt: -1 });

      return res.status(200).json({
        success: true,
        count: questions.length,
        data: questions,
      });
    }

    // Fallback if DB collection is empty
    const fallback = getFallbackQuestions(category, difficulty, limit, random);
    return res.status(200).json({
      success: true,
      count: fallback.length,
      data: fallback,
      isFallback: true,
    });
  } catch (error) {
    console.warn(`Database query error (using fallback questions): ${error.message}`);
    const fallback = getFallbackQuestions(category, difficulty, limit, random);
    return res.status(200).json({
      success: true,
      count: fallback.length,
      data: fallback,
      isFallback: true,
    });
  }
};

// @desc    Get all unique categories with counts
// @route   GET /api/questions/categories
// @access  Public / User
exports.getCategories = async (req, res) => {
  try {
    const count = await Question.countDocuments();
    if (count > 0) {
      const categories = await Question.aggregate([
        {
          $group: {
            _id: '$category',
            totalQuestions: { $sum: 1 },
            difficulties: { $addToSet: '$difficulty' },
          },
        },
        {
          $project: {
            _id: 0,
            name: '$_id',
            totalQuestions: 1,
            difficulties: 1,
          },
        },
        { $sort: { name: 1 } },
      ]);

      return res.status(200).json({
        success: true,
        count: categories.length,
        data: categories,
      });
    }

    const fallback = getFallbackCategories();
    return res.status(200).json({
      success: true,
      count: fallback.length,
      data: fallback,
    });
  } catch (error) {
    const fallback = getFallbackCategories();
    return res.status(200).json({
      success: true,
      count: fallback.length,
      data: fallback,
    });
  }
};

// @desc    Get single question by ID
// @route   GET /api/questions/:id
// @access  Public / User
exports.getQuestionById = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      const fallbackQ = defaultQuestions.find((q) => q._id === req.params.id);
      if (fallbackQ) {
        return res.status(200).json({ success: true, data: fallbackQ });
      }
      return res.status(404).json({ success: false, error: 'Question not found' });
    }
    res.status(200).json({ success: true, data: question });
  } catch (error) {
    const fallbackQ = defaultQuestions.find((q) => q._id === req.params.id);
    if (fallbackQ) {
      return res.status(200).json({ success: true, data: fallbackQ });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create a single question
// @route   POST /api/questions
// @access  Admin
exports.createQuestion = async (req, res) => {
  try {
    const { title, category, difficulty, options, correctAnswer, explanation } = req.body;

    if (!title || !category || !options || !correctAnswer) {
      return res.status(400).json({
        success: false,
        error: 'Please provide title, category, options, and correctAnswer',
      });
    }

    if (!options.includes(correctAnswer)) {
      return res.status(400).json({
        success: false,
        error: 'Correct answer must match one of the provided options exactly',
      });
    }

    const question = await Question.create({
      title,
      category,
      difficulty: difficulty || 'Medium',
      options,
      correctAnswer,
      explanation: explanation || '',
    });

    res.status(201).json({ success: true, data: question });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Update a question
// @route   PUT /api/questions/:id
// @access  Admin
exports.updateQuestion = async (req, res) => {
  try {
    const { options, correctAnswer } = req.body;
    if (options && correctAnswer && !options.includes(correctAnswer)) {
      return res.status(400).json({
        success: false,
        error: 'Correct answer must match one of the provided options',
      });
    }

    const question = await Question.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!question) {
      return res.status(404).json({ success: false, error: 'Question not found' });
    }

    res.status(200).json({ success: true, data: question });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Delete a question
// @route   DELETE /api/questions/:id
// @access  Admin
exports.deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, error: 'Question not found' });
    }
    res.status(200).json({ success: true, message: 'Question deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Upload & parse CSV questions
// @route   POST /api/questions/upload-csv
// @access  Admin
exports.uploadCSV = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No CSV file uploaded' });
  }

  const results = [];
  const errors = [];
  let rowIndex = 1;

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (row) => {
      rowIndex++;
      const title = row.title ? row.title.trim() : '';
      const category = row.category ? row.category.trim() : '';
      const difficulty = row.difficulty ? row.difficulty.trim() : 'Medium';
      const correctAnswer = row.correctAnswer ? row.correctAnswer.trim() : '';
      const explanation = row.explanation ? row.explanation.trim() : '';

      let options = [];
      if (row.option1 || row.option2 || row.option3 || row.option4) {
        options = [row.option1, row.option2, row.option3, row.option4]
          .map((opt) => (opt ? opt.trim() : ''))
          .filter(Boolean);
      } else if (row.options) {
        options = row.options
          .split('|')
          .map((opt) => opt.trim())
          .filter(Boolean);
      }

      if (!title || !category || options.length < 2 || !correctAnswer) {
        errors.push(`Row ${rowIndex}: Missing required fields or less than 2 options.`);
        return;
      }

      if (!options.includes(correctAnswer)) {
        errors.push(`Row ${rowIndex}: Correct answer "${correctAnswer}" not found in options.`);
        return;
      }

      results.push({
        title,
        category,
        difficulty: ['Easy', 'Medium', 'Hard'].includes(difficulty) ? difficulty : 'Medium',
        options,
        correctAnswer,
        explanation,
      });
    })
    .on('end', async () => {
      try {
        if (fs.existsSync(req.file.path)) {
          fs.unlinkSync(req.file.path);
        }
      } catch (cleanupErr) {
        console.error('File cleanup error:', cleanupErr);
      }

      if (results.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'No valid questions found in CSV file.',
          details: errors,
        });
      }

      try {
        const insertedQuestions = await Question.insertMany(results, { ordered: false });
        res.status(200).json({
          success: true,
          message: `Successfully imported ${insertedQuestions.length} questions.`,
          count: insertedQuestions.length,
          skippedErrors: errors.length > 0 ? errors : undefined,
        });
      } catch (insertErr) {
        res.status(500).json({
          success: false,
          error: 'Database bulk insert failed',
          details: insertErr.message,
        });
      }
    })
    .on('error', (streamErr) => {
      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).json({ success: false, error: 'CSV parsing error', details: streamErr.message });
    });
};
