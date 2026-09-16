# Tech Quiz Master 🚀

A modern full-stack MERN quiz web application featuring Clerk Authentication, CSV question bank ingestion, animated timer-driven assessments, user performance history, and comprehensive admin management.

---

## 🌟 Key Features

- **Interactive Assessments**: Timed quizzes with immediate response feedback, progress tracking, and detailed question explanations.
- **Category & Difficulty Filters**: Explore curated topics across HTML, CSS, JavaScript, React, Node.js, and MongoDB.
- **Bulk CSV Ingestion**: Admin drag-and-drop CSV uploader with frontend preview (`PapaParse`) and backend stream ingestion (`csv-parser`).
- **User Performance History**: Attempt tracking, scoring analytics, and grade badges.
- **Unified Dev Runner**: Single-command execution using `concurrently` for running both Backend and Frontend together.
- **Zero-Config Fallback**: Built-in fallback question repository and development authentication provider for immediate local testing.

---

## 🏗️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide React, PapaParse, React Router DOM, Axios
- **Backend**: Node.js, Express.js, Multer, CSV-Parser, Dotenv, Cors
- **Database**: MongoDB & Mongoose ORM
- **Authentication**: Clerk Auth (`@clerk/clerk-react`, `@clerk/express`)

---

## ⚡ Quick Start

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/rakesh8345/Quiz0-app.git
cd Quiz0-app

# Install all dependencies across root, backend, and frontend
npm run install:all
```

### 2. Environment Variables Setup (Optional)
Copy `.env.example` files if you want to configure custom MongoDB or Clerk keys:
- `quiz-app-backend/.env`
- `quiz-app-frontend/.env`

*(Note: The app will run in offline dev mode with built-in default questions if environment keys are omitted).*

### 3. Run Development Servers
```bash
npm run dev
```
- **Frontend App**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

---

## 📁 Repository Structure

```
├── app.md                    # Architecture specification
├── progress.md               # Implementation progress tracker
├── sample-questions.csv      # Sample bulk question dataset
├── package.json              # Root orchestration package
├── quiz-app-backend/         # Express API, MongoDB models, routes & controllers
└── quiz-app-frontend/        # Vite React frontend, Tailwind CSS, components & pages
```
