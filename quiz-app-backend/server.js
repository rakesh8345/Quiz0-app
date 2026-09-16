const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { autoSeedQuestions } = require('./data/seedQuestions');

// Load environment variables
dotenv.config();

// Connect to MongoDB & auto-seed
connectDB().then(() => {
  autoSeedQuestions();
});

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Optional Clerk middleware integration if configured
if (process.env.CLERK_SECRET_KEY) {
  try {
    const { clerkMiddleware } = require('@clerk/express');
    app.use(clerkMiddleware());
    console.log('Clerk Express Middleware initialized.');
  } catch (err) {
    console.warn('Clerk Express Middleware could not be initialized:', err.message);
  }
}

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Tech Quiz Master API is running',
    timestamp: new Date().toISOString(),
  });
});

// Mount Routes
app.use('/api/questions', require('./routes/questionRoutes'));
app.use('/api/results', require('./routes/resultRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: `Not Found - ${req.originalUrl}`,
  });
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('API Error:', err.stack || err.message);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
