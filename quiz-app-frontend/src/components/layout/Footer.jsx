import React from 'react';
import { Terminal, Heart, Github, Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950/80 mt-auto py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-400 text-sm">
          <Code2 className="w-4 h-4 text-indigo-400" />
          <span>Tech Quiz Master &copy; {new Date().getFullYear()}</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline text-xs text-slate-500">
            Full-Stack MERN + Clerk Auth
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-400">
          <span className="hover:text-slate-300 transition-colors">Interactive Assessments</span>
          <span className="hover:text-slate-300 transition-colors">Bulk CSV Parser</span>
          <span className="hover:text-slate-300 transition-colors">Role Management</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
