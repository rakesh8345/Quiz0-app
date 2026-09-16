import React, { useState, useEffect } from 'react';
import { useUser, SignedIn, SignedOut, SignInButton } from '../context/AuthContext';
import { History, Calendar, Trophy, Zap, Clock, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchUserResults } from '../services/api';

const HistoryPage = () => {
  const { user, isLoaded } = useUser();
  const [results, setResults] = useState([]);
  const [stats, setStats] = useState({ totalQuizzes: 0, averageScore: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadHistory(user.id);
    } else if (isLoaded) {
      loadHistory('demo-user-123');
    }
  }, [user, isLoaded]);

  const loadHistory = async (userId) => {
    try {
      setLoading(true);
      const res = await fetchUserResults(userId);
      setResults(res.data || []);
      setStats(res.stats || { totalQuizzes: res.data?.length || 0, averageScore: 0 });
    } catch (err) {
      console.error('Failed to load user history:', err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <History className="w-7 h-7 text-indigo-400" />
            Quiz Performance History
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Review past assessment scores, categories, and test analytics
          </p>
        </div>

        <Link
          to="/"
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl flex items-center gap-2 transition-all self-start sm:self-auto shadow-md shadow-indigo-600/20"
        >
          <Zap className="w-4 h-4" />
          Take New Quiz
        </Link>
      </div>

      <SignedOut>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center max-w-lg mx-auto mb-10 shadow-xl">
          <ShieldAlert className="w-12 h-12 text-indigo-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Sign in to Save History</h3>
          <p className="text-slate-400 text-sm mb-6">
            Sign in with Clerk Auth to track your progress across multiple categories and earn skill mastery badges.
          </p>
          <SignInButton mode="modal">
            <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition-all">
              Sign In Now
            </button>
          </SignInButton>
        </div>
      </SignedOut>

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <span className="text-xs text-slate-400 block mb-1">Total Tests Completed</span>
          <span className="text-3xl font-extrabold text-white">{stats.totalQuizzes}</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <span className="text-xs text-slate-400 block mb-1">Average Score</span>
          <span className="text-3xl font-extrabold text-indigo-400">
            {stats.averageScore}%
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <span className="text-xs text-slate-400 block mb-1">Mastery Status</span>
          <span className="text-xl font-bold text-emerald-400 mt-1 block">
            {stats.averageScore >= 70 ? 'Proficient 🚀' : stats.totalQuizzes > 0 ? 'In Progress 💡' : 'Ready to Start'}
          </span>
        </div>
      </div>

      {/* Results List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <h2 className="text-lg font-bold text-white mb-6">Past Quiz Attempts</h2>

        {loading ? (
          <div className="py-12 flex justify-center">
            <div className="w-8 h-8 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <Trophy className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-base font-medium text-slate-300">No quiz attempts recorded yet.</p>
            <p className="text-xs text-slate-500 mt-1">Take a quiz from the categories page to build your history!</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/70">
            {results.map((item) => (
              <div
                key={item._id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-800/30 px-3 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-400">
                    {item.category.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">{item.category}</h4>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(item.createdAt).toLocaleDateString()}
                      </span>
                      {item.timeTaken > 0 && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.timeTaken}s
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-auto">
                  <div className="text-right">
                    <span className="text-sm font-bold text-white block">
                      {item.score} / {item.totalQuestions}
                    </span>
                    <span
                      className={`text-xs font-semibold ${
                        item.percentage >= 70
                          ? 'text-emerald-400'
                          : item.percentage >= 50
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {item.percentage}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
