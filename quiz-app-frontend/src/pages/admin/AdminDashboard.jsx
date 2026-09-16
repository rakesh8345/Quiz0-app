import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Award,
  BarChart3,
  RefreshCw,
  PlusCircle,
} from 'lucide-react';
import { fetchAdminStats, fetchCategories, fetchQuestions } from '../../services/api';
import CsvUploader from '../../components/admin/CsvUploader';
import QuestionTable from '../../components/admin/QuestionTable';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalQuestions: 0,
    totalQuizzesTaken: 0,
    uniqueUsersCount: 0,
    totalCategories: 0,
    avgOverallScore: 0,
    categoriesBreakdown: [],
  });
  const [categories, setCategories] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAllAdminData();
  }, []);

  const loadAllAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, categoriesRes, questionsRes] = await Promise.all([
        fetchAdminStats().catch(() => ({ data: {} })),
        fetchCategories().catch(() => ({ data: [] })),
        fetchQuestions({ limit: 100 }).catch(() => ({ data: [] })),
      ]);

      setStats(
        statsRes.data || {
          totalQuestions: questionsRes.data?.length || 0,
          totalQuizzesTaken: 0,
          uniqueUsersCount: 0,
          totalCategories: categoriesRes.data?.length || 0,
          avgOverallScore: 0,
        }
      );
      setCategories(categoriesRes.data || []);
      setQuestions(questionsRes.data || []);
    } catch (err) {
      console.error('Error fetching admin dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-2">
            <LayoutDashboard className="w-3.5 h-3.5" />
            Admin Operations Panel
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Admin Dashboard & Question Management
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage question banks, import bulk CSV files, and monitor platform performance
          </p>
        </div>

        <button
          onClick={loadAllAdminData}
          disabled={loading}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium rounded-xl flex items-center gap-2 transition-all self-start sm:self-auto border border-slate-700"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh Stats
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Questions</span>
            <BookOpen className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{stats.totalQuestions || questions.length}</div>
          <span className="text-xs text-slate-500 mt-1 block">In database repository</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Tests Taken</span>
            <BarChart3 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{stats.totalQuizzesTaken || 0}</div>
          <span className="text-xs text-slate-500 mt-1 block">Across all subjects</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Active Users</span>
            <Users className="w-5 h-5 text-violet-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{stats.uniqueUsersCount || 0}</div>
          <span className="text-xs text-slate-500 mt-1 block">Registered via Clerk</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Avg Accuracy</span>
            <Award className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-indigo-400">
            {stats.avgOverallScore || 0}%
          </div>
          <span className="text-xs text-slate-500 mt-1 block">Overall performance</span>
        </div>
      </div>

      {/* CSV Uploader Component */}
      <CsvUploader onUploadSuccess={loadAllAdminData} />

      {/* Questions Management Table */}
      <QuestionTable
        questions={questions}
        categories={categories}
        onRefresh={loadAllAdminData}
      />
    </div>
  );
};

export default AdminDashboard;
