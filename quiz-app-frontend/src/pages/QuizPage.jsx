import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useUser } from '../context/AuthContext';
import {
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { fetchQuestions } from '../services/api';
import { getFallbackQuestions } from '../data/defaultQuestions';

const QuizPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useUser();

  const category = searchParams.get('category') || 'HTML';
  const difficulty = searchParams.get('difficulty') || 'All';
  const count = parseInt(searchParams.get('count') || '10', 10);

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [totalTimeSpent, setTotalTimeSpent] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    loadQuestions();
  }, [category, difficulty, count]);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      const res = await fetchQuestions({
        category: category === 'All' ? undefined : category,
        difficulty: difficulty === 'All' ? undefined : difficulty,
        limit: count,
        random: 'true',
      });

      if (res.data && res.data.length > 0) {
        setQuestions(res.data);
      } else {
        const fallback = getFallbackQuestions(category, difficulty, count);
        setQuestions(fallback);
      }
    } catch (err) {
      console.warn('Backend unavailable, using client question repository:', err.message);
      const fallback = getFallbackQuestions(category, difficulty, count);
      setQuestions(fallback);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loading || questions.length === 0 || quizFinished) return;

    setTimeLeft(30);
    clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNextQuestion();
          return 30;
        }
        return prev - 1;
      });
      setTotalTimeSpent((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentIndex, loading, questions.length, quizFinished]);

  const handleSelectOption = (option) => {
    if (selectedAnswers[currentIndex] !== undefined) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: option,
    }));
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setShowExplanation(false);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    clearInterval(timerRef.current);
    setQuizFinished(true);

    let score = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        score++;
      }
    });

    const resultState = {
      category,
      difficulty,
      score,
      totalQuestions: questions.length,
      timeTaken: totalTimeSpent,
      userAnswers: selectedAnswers,
      questions,
      userId: user?.id,
      userEmail: user?.primaryEmailAddress?.emailAddress,
      userName: user?.fullName || 'Anonymous Quizzer',
    };

    navigate('/result', { state: resultState });
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
        <p className="text-slate-400 text-sm">Preparing your quiz questions...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center max-w-md mx-auto text-center px-4">
        <AlertCircle className="w-12 h-12 text-amber-400 mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">No Questions Found</h2>
        <p className="text-slate-400 text-sm mb-6">
          There are currently no questions available for category "{category}".
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl"
        >
          Return to Categories
        </button>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const selectedOption = selectedAnswers[currentIndex];
  const hasAnswered = selectedOption !== undefined;
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      {/* Header bar: Category, Progress & Timer */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-6 mb-6 shadow-xl">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-lg text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {category}
            </span>
            <span className="text-xs text-slate-400">
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>

          <div
            className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-bold ${
              timeLeft <= 5
                ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse'
                : 'bg-slate-800 text-slate-300 border-slate-700'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-500 to-violet-500 h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Question Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl mb-6">
        <div className="flex items-start justify-between gap-4 mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
            {currentQ.title}
          </h2>
          <span className="px-2.5 py-1 text-[11px] font-semibold rounded bg-slate-800 text-slate-300 border border-slate-700 flex-shrink-0">
            {currentQ.difficulty || 'Medium'}
          </span>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {currentQ.options.map((option, idx) => {
            const isSelected = selectedOption === option;
            const isCorrect = option === currentQ.correctAnswer;

            let optionStyle = 'bg-slate-950/80 border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800/40 text-slate-200';

            if (hasAnswered) {
              if (isCorrect) {
                optionStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 shadow-md shadow-emerald-950/30';
              } else if (isSelected && !isCorrect) {
                optionStyle = 'bg-rose-950/60 border-rose-500 text-rose-200 shadow-md shadow-rose-950/30';
              } else {
                optionStyle = 'bg-slate-950/40 border-slate-850 opacity-40 text-slate-400';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(option)}
                className={`w-full p-4 rounded-2xl border text-left font-medium text-sm transition-all duration-200 flex items-center justify-between gap-3 ${optionStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </div>

                {hasAnswered && (
                  <div>
                    {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                    {isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400" />}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Card */}
        {hasAnswered && currentQ.explanation && (
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 text-xs sm:text-sm text-indigo-200 flex items-start gap-3 mb-6 animate-fadeIn">
            <Sparkles className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-indigo-300">Explanation: </strong>
              {currentQ.explanation}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <div className="text-xs text-slate-400">
            {hasAnswered ? 'Answer registered.' : 'Select an option to proceed.'}
          </div>

          <button
            type="button"
            disabled={!hasAnswered}
            onClick={handleNextQuestion}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/25 flex items-center gap-2 transition-all"
          >
            {currentIndex + 1 === questions.length ? 'Submit Assessment' : 'Next Question'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
