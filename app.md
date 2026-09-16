# Tech Quiz Master - Full MERN Stack Implementation Guide

This guide provides a comprehensive architecture breakdown and step-by-step implementation plan for building **Tech Quiz Master**, a full-stack quiz web application using MongoDB, Express, React (Vite), Node.js, Tailwind CSS, Clerk Authentication, and CSV Parser integration.

## 1. Project Overview & Architecture

### Key Features

* **User Interface:**

  * Secure Authentication (Clerk Auth - Sign In / Sign Up / Social Login).

  * Subject/Category selection dashboard.

  * Interactive quiz execution interface with timed questions, progress indicator, and smooth navigation.

  * User history tracking and instant score results.

* **Admin Interface:**

  * Admin-only dashboard secured via user roles/metadata.

  * Bulk question management via **CSV File Upload** (parsed on backend/frontend using CSV parser).

  * Real-time quiz statistics (Total users, quizzes taken, top scores, question counts).

  * Question CRUD operations.

## 2. Tech Stack Breakdown

| 

| **Layer** | **Technology** | **Purpose** | 
| **Frontend** | React (Vite) | Fast UI development and component-based rendering | 
| **Styling** | Tailwind CSS | Rapid utility-first CSS styling | 
| **Authentication** | Clerk (`@clerk/clerk-react`, `@clerk/express`) | Out-of-the-box user management, JWT verification, and RBAC | 
| **Backend Framework** | Node.js + Express.js | REST API development, routing, and controller logic | 
| **Database** | MongoDB + Mongoose ORM | Document storage for quizzes, user attempts, and stats | 
| **Data Parsing** | `csv-parser` / `papaparse` | Uploading and parsing bulk CSV question banks | 
| **HTTP Client** | Axios | Frontend to API network requests | 

## 3. Data Models (Mongoose Schemas)

### Question Schema (`models/Question.js`)

```
const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true }, // e.g., JavaScript, React, Node.js
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
  explanation: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Question', questionSchema);

```

### Quiz Result Schema (`models/Result.js`)

```
const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  userId: { type: String, required: true }, // Clerk User ID
  userEmail: { type: String, required: true },
  category: { type: String, required: true },
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  percentage: { type: Number, required: true },
  timeTaken: { type: Number }, // in seconds
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);

```

## 4. API Endpoints Specification

### Authentication Middleware

Integrate Clerk Express Middleware to guard protected routes and extract user identity.

### Endpoints Matrix

| **HTTP Method** | **Endpoint** | **Description** | **Access** | 
| `GET` | `/api/questions` | Get all questions or filter by category | Public / User | 
| `GET` | `/api/questions/categories` | Get list of available categories | Public / User | 
| `POST` | `/api/questions/upload-csv` | Upload CSV and batch create questions | Admin | 
| `POST` | `/api/questions` | Create a single question | Admin | 
| `DELETE` | `/api/questions/:id` | Delete a specific question | Admin | 
| `POST` | `/api/results` | Submit user quiz score | Authenticated User | 
| `GET` | `/api/results/user/:userId` | Fetch user's history | Authenticated User | 
| `GET` | `/api/admin/stats` | Aggregate dashboard statistics | Admin | 

## 5. CSV Parsing Logic & Integration

### Sample CSV Structure (`questions.csv`)

```
title,category,difficulty,option1,option2,option3,option4,correctAnswer,explanation
"What does HTML stand for?","HTML","Easy","Hyper Text Markup Language","High Text Marking Language","Hyper Transfer Markup Language","None","Hyper Text Markup Language","Standard markup language for web applications."

```

### Backend CSV Controller (`controllers/questionController.js`)

```
const fs = require('fs');
const csv = require('csv-parser');
const Question = require('../models/Question');

exports.uploadCSV = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No CSV file uploaded' });
  }

  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (row) => {
      results.push({
        title: row.title,
        category: row.category,
        difficulty: row.difficulty || 'Medium',
        options: [row.option1, row.option2, row.option3, row.option4],
        correctAnswer: row.correctAnswer,
        explanation: row.explanation || ''
      });
    })
    .on('end', async () => {
      try {
        await Question.insertMany(results);
        fs.unlinkSync(req.file.path); // Delete temp file
        res.status(200).json({ message: 'Questions uploaded successfully', count: results.length });
      } catch (err) {
        res.status(500).json({ error: 'Database insert failed', details: err.message });
      }
    });
};

```

## 6. Step-by-Step Step Implementation Guide

### Phase 1: Backend Setup

1. **Initialize Project:**

   ```
   mkdir quiz-app-backend && cd quiz-app-backend
   npm init -y
   npm install express mongoose dotenv cors multer csv-parser @clerk/express
   
   ```

2. **Setup Server Configuration:**
   Create `.env` containing `PORT`, `MONGO_URI`, and `CLERK_SECRET_KEY`.

3. **Connect Mongo Database & Define Models:**
   Set up connection inside `config/db.js` and load Mongoose models.

4. **Implement Controllers & Routes:**

   * Write question routes with `multer` file upload middleware.

   * Build result storage endpoints.

### Phase 2: Frontend Setup

1. **Initialize React + Vite + Tailwind:**

   ```
   npm create vite@latest quiz-app-frontend -- --template react
   cd quiz-app-frontend
   npm install
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   
   ```

2. **Install Icons & Clerk Auth:**

   ```
   npm install @clerk/clerk-react axios lucide-react papaparse react-router-dom
   
   ```

3. **Configure Clerk Provider:**
   Wrap `<App />` with `<ClerkProvider publishableKey={PUBLISHABLE_KEY}>` inside `main.jsx`.

### Phase 3: Building Components & Pages

1. **Header / Navbar:**
   Include Clerk `<SignedIn>`, `<SignedOut>`, `<UserButton />`, and `<SignInButton />` components for seamless auth.

2. **Category Selection Dashboard:**
   Fetch available quiz topics from `/api/questions/categories` and display interactive cards.

3. **Active Quiz Screen:**

   * Manage local state for `currentQuestionIndex`, `selectedOption`, `score`, and `timer`.

   * Implement step-by-step question view with instant response validation or submit-at-end logic.

4. **Results Summary Page:**
   Display score breakdown, correct answers review, and option to retake or save results to database.

5. **Admin Dashboard:**

   * CSV file drag-and-drop file uploader component using `FormData`.

   * Quick statistics cards (Total Questions, Active Users, Total Tests Completed).

   * Question list table with single item delete action.

### Phase 4: Full-Stack Project Orchestration & Unified Dev Runner

To avoid running backend and frontend in separate terminals one-by-one, the root project incorporates `concurrently`:

```json
// Root package.json
{
  "name": "tech-quiz-master",
  "scripts": {
    "dev": "concurrently -n \"BACKEND,FRONTEND\" -c \"bgBlue.bold,bgMagenta.bold\" \"npm run dev --prefix quiz-app-backend\" \"npm run dev --prefix quiz-app-frontend\"",
    "dev:backend": "npm run dev --prefix quiz-app-backend",
    "dev:frontend": "npm run dev --prefix quiz-app-frontend",
    "install:all": "npm install && npm install --prefix quiz-app-backend && npm install --prefix quiz-app-frontend",
    "build": "npm run build --prefix quiz-app-frontend"
  }
}
```

#### Quick Start Commands:
```bash
# 1. Install all dependencies across root, backend, and frontend
npm run install:all

# 2. Run both Backend and Frontend concurrently with one command
npm run dev
```

## 7. Execution Checklist

* [x] Initialize Root Workspace & Concurrently Unified Dev Runner.
* [x] Initialize MongoDB Database models and schema controllers.
* [x] Configure Clerk Application Authentication & safe dev fallback.
* [x] Test Backend API routes & Question/Result controllers.
* [x] Validate CSV parsing against standard sample file layout.
* [x] Build and test Frontend UI, timer quiz runner, and Admin dashboard.
* [ ] Deploy backend (e.g., Render/Railway) and frontend (e.g., Vercel/Netlify).