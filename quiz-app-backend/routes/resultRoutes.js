const express = require('express');
const router = express.Router();
const {
  submitResult,
  getUserResults,
  getResultById,
} = require('../controllers/resultController');
const { requireUserAuth } = require('../middleware/auth');

router.post('/', requireUserAuth, submitResult);
router.get('/user/:userId', requireUserAuth, getUserResults);
router.get('/:id', requireUserAuth, getResultById);

module.exports = router;
