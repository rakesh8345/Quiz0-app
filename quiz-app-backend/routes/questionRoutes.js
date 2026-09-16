const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const os = require('os');
const {
  getAllQuestions,
  getCategories,
  getQuestionById,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  uploadCSV,
} = require('../controllers/questionController');
const { requireAdminAuth } = require('../middleware/auth');

// Setup multer storage for temporary CSV upload
const upload = multer({
  dest: path.join(os.tmpdir(), 'quiz_uploads'),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === 'text/csv' ||
      file.mimetype === 'application/vnd.ms-excel' ||
      file.originalname.endsWith('.csv')
    ) {
      cb(null, true);
    } else {
      cb(new Error('Only .csv files are supported!'), false);
    }
  },
});

// Category route
router.get('/categories', getCategories);

// Upload CSV route (Admin)
router.post('/upload-csv', requireAdminAuth, upload.single('file'), uploadCSV);

// Main Questions CRUD
router.route('/')
  .get(getAllQuestions)
  .post(requireAdminAuth, createQuestion);

router.route('/:id')
  .get(getQuestionById)
  .put(requireAdminAuth, updateQuestion)
  .delete(requireAdminAuth, deleteQuestion);

module.exports = router;
