const express = require('express');
const router = express.Router();
const { getAdminStats } = require('../controllers/adminController');
const { requireAdminAuth } = require('../middleware/auth');

router.get('/stats', requireAdminAuth, getAdminStats);

module.exports = router;
