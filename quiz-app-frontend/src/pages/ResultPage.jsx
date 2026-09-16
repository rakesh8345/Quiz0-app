import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/AuthContext';
import {
  Trophy,
  Award,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { submitQuizResult } from '../services/api';

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const state = location.state;

  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    if (!state) {
      navigate('/');
      return;
    }

    if (!saved) {
      saveResultToBackend();
    }
  }, [state]);

  if (!state) return null;

  const {
    category,
    difficulty,
    score,
    totalQuestions,
    timeTaken,
    userAnswers,
    questions,
    userId,
    userEmail,
    userName,
  } = state;

  const percentage = Math.round((score / totalQuestions) * 100);

  const saveResultToBackend = async () => {
    try {
      const effectiveUserId = user?.id || userId || 'guest-user';
      const effectiveEmail = user?.primaryEmailAddress?.emailAddress || userEmail || 'guest@example.com';
      const effectiveName = user?.fullName || userName || 'Guest Quizzer';

      await submitQuizResult({
        userId: effectiveUserId,
        userEmail: effectiveEmail,
        userName: effectiveName,
        category,
        score,
        totalQuestions,
        timeTaken,
      });
      setSaved(true);
    } catch (err) {
      console.warn('Backend sync note:', err.message);
      setSaveError('Score saved in local session.');
    }
  };

  const getPerformanceBadge = () => {
    if (percentage >= 90) return { title: 'Mastery Level 🏆', color: 'text-amber-400 bg-amber-400/10 border-amber-400/30' };
    if (percentage >= 70) return { title: 'Proficient 🚀', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30' };
    if (percentage >= 50) return { title: 'Intermediate 💡', color: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/30' };
    return { title: 'Keep Practicing 📚', color: 'text-rose-400 bg-rose-400/10 border-rose-400/30' };
  };

  const badge = getPerformanceBadge();

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Result Hero Card */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl text-center mb-8 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold border mb-4 shadow-sm font-mono tracking-wide ${badge.color}`}>
            <Trophy className="w-4 h-4" />
            {badge.title}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            Quiz Completed!
          </h1>
          <p className="text-slate-400 text-sm mb-8">
            Here is how you performed in <span className="text-indigo-400 font-semibold">{category}</span>
          </p>

          {/* Stats Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto mb-8">
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
              <span className="text-xs text-slate-400 block mb-1">Score</span>
              <span className="text-2xl font-extrabold text-white">
                {score} / {totalQuestions}
              </span>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
              <span className="text-xs text-slate-400 block mb-1">Percentage</span>
              <span className="text-2xl font-extrabold text-indigo-400">
                {percentage}%
              </span>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
              <span className="text-xs text-slate-400 block mb-1">Time Spent</span>
              <span className="text-2xl font-extrabold text-slate-200">
                {timeTaken}s
              </span>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4">
              <span className="text-xs text-slate-400 block mb-1">Accuracy</span>
              <span className="text-2xl font-extrabold text-emerald-400">
                {percentage >= 50 ? 'Passed' : 'Needs Review'}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate(`/quiz?category=${encodeURIComponent(category)}&difficulty=${difficulty}&count=${totalQuestions}`)}
              className="px-6 py-3 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/30 flex items-center gap-2 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Quiz
            </button>
            <Link
              to="/"
              className="px-6 py-3 rounded-xl font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              Explore Other Categories
            </Link>
          </div>
        </div>
      </div>

      {/* Review Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-400" />
          Question Breakdown & Explanations
        </h2>

        <div className="space-y-6">
          {questions.map((q, idx) => {
            const userAnswer = userAnswers[idx];
            const isCorrect = userAnswer === q.correctAnswer;

            return (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all ${
                  isCorrect
                    ? 'bg-slate-950/60 border-emerald-900/40'
                    : 'bg-slate-950/60 border-rose-900/40'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="font-semibold text-slate-200 text-sm sm:text-base">
                    {idx + 1}. {q.title}
                  </h3>
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
                      <XCircle className="w-3.5 h-3.5" /> Incorrect
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs mb-3">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block mb-0.5 font-medium">Your Answer:</span>
                    <span className={isCorrect ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>
                      {userAnswer || 'No Answer (Timed Out)'}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block mb-0.5 font-medium">Correct Answer:</span>
                    <span className="text-emerald-400 font-semibold">{q.correctAnswer}</span>
                  </div>
                </div>

                {q.explanation && (
                  <div className="text-xs text-indigo-300 bg-indigo-950/30 border border-indigo-800/30 p-3 rounded-xl flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong>Why: </strong>
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
