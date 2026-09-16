import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Code2,
  Sparkles,
  Layers,
  ArrowRight,
  Zap,
  Play,
  CheckCircle,
  Clock,
  HelpCircle,
} from 'lucide-react';
import { fetchCategories } from '../services/api';

const categoryIcons = {
  HTML: '🌐',
  CSS: '🎨',
  JavaScript: '⚡',
  React: '⚛️',
  'Node.js': '🟢',
  MongoDB: '🍃',
  Python: '🐍',
  Git: '🐙',
};

const categoryDescriptions = {
  HTML: 'Core web structures, semantic markup, and standard HTML5 elements.',
  CSS: 'Styling, layout systems (Flexbox/Grid), typography, and modern responsive rules.',
  JavaScript: 'ES6+ syntax, asynchronous programming, event loops, and closures.',
  React: 'Hooks, virtual DOM reconciliation, state management, and component lifecycles.',
  'Node.js': 'Backend runtime, non-blocking I/O, core modules, and Express workflows.',
  MongoDB: 'NoSQL collections, document queries, aggregations, and indexing.',
};

const HomePage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [questionCount, setQuestionCount] = useState(10);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const res = await fetchCategories();
      if (res.data && res.data.length > 0) {
        setCategories(res.data);
      } else {
        setCategories([
          { name: 'HTML', totalQuestions: 4, difficulties: ['Easy'] },
          { name: 'CSS', totalQuestions: 4, difficulties: ['Easy', 'Medium'] },
          { name: 'JavaScript', totalQuestions: 4, difficulties: ['Easy', 'Medium', 'Hard'] },
          { name: 'React', totalQuestions: 3, difficulties: ['Easy', 'Medium'] },
          { name: 'Node.js', totalQuestions: 2, difficulties: ['Easy', 'Medium'] },
          { name: 'MongoDB', totalQuestions: 2, difficulties: ['Easy'] },
        ]);
      }
    } catch (err) {
      console.warn('Error loading categories from API, using fallback:', err.message);
      setCategories([
        { name: 'HTML', totalQuestions: 4, difficulties: ['Easy'] },
        { name: 'CSS', totalQuestions: 4, difficulties: ['Easy', 'Medium'] },
        { name: 'JavaScript', totalQuestions: 4, difficulties: ['Easy', 'Medium', 'Hard'] },
        { name: 'React', totalQuestions: 3, difficulties: ['Easy', 'Medium'] },
        { name: 'Node.js', totalQuestions: 2, difficulties: ['Easy', 'Medium'] },
        { name: 'MongoDB', totalQuestions: 2, difficulties: ['Easy'] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleStartQuizClick = (cat) => {
    setSelectedCategory(cat);
    setIsModalOpen(true);
  };

  const handleLaunchQuiz = () => {
    setIsModalOpen(false);
    navigate(`/quiz?category=${encodeURIComponent(selectedCategory.name)}&difficulty=${selectedDifficulty}&count=${questionCount}`);
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-950 border border-indigo-500/20 p-8 sm:p-12 mb-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Next-Gen Developer Assessments
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Master Modern Tech Skills with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Interactive Quizzes
            </span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed">
            Test your knowledge across HTML, CSS, JavaScript, React, Node.js, and MongoDB. Instant feedback, timer-driven challenges, and comprehensive analytics.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                if (categories.length > 0) handleStartQuizClick(categories[0]);
              }}
              className="px-6 py-3.5 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/30 flex items-center gap-2 transition-all group"
            >
              <Zap className="w-5 h-5 fill-white" />
              Quick Start Assessment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#categories-section"
              className="px-6 py-3.5 rounded-xl font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition-all"
            >
              Browse Categories
            </a>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div id="categories-section" className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
              <Layers className="w-7 h-7 text-indigo-400" />
              Choose a Category
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Select a domain to start a customized quiz session
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-56 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const icon = categoryIcons[cat.name] || '💡';
              const description =
                categoryDescriptions[cat.name] ||
                `Explore comprehensive questions covering ${cat.name} fundamentals and best practices.`;

              return (
                <div
                  key={cat.name}
                  onClick={() => handleStartQuizClick(cat)}
                  className="group relative bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-4xl">{icon}</span>
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono">
                        {cat.totalQuestions} Questions
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                      {description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <div className="flex gap-1.5">
                      {(cat.difficulties || ['Easy', 'Medium']).map((diff) => (
                        <span
                          key={diff}
                          className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300"
                        >
                          {diff}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-400 group-hover:translate-x-1 transition-transform">
                      Start Quiz <Play className="w-3 h-3 fill-indigo-400" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quiz Config Modal */}
      {isModalOpen && selectedCategory && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">
                {categoryIcons[selectedCategory.name] || '💡'}
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {selectedCategory.name} Quiz
                </h3>
                <p className="text-xs text-slate-400">
                  Configure your assessment parameters
                </p>
              </div>
            </div>

            <div className="space-y-4 my-6">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Select Difficulty
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setSelectedDifficulty(diff)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        selectedDifficulty === diff
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Number of Questions
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[5, 10, 20].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setQuestionCount(num)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        questionCount === num
                          ? 'bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {num} Questions
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1.5">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  <span>30 seconds per question</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Instant explanation & results review</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 text-sm font-semibold text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleLaunchQuiz}
                className="flex-1 py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" />
                Launch Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
