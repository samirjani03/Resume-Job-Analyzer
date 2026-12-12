import React from 'react';
import { Sparkles, Users, GraduationCap, ShieldCheck, History, Award, Settings } from 'lucide-react';

export default function Navbar({ activeMode, setActiveMode, redactPii, setRedactPii, onOpenHistory, onOpenSettings, providerStatus }) {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-gray-800 px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
      {/* Brand Logo */}
      <div className="flex items-center space-x-2.5 sm:space-x-3">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl gradient-btn flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white animate-pulse" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white">TalentMatch <span className="gradient-text">AI</span></h1>
            <span className="hidden md:inline-block text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
              Decision Support
            </span>
          </div>
          <p className="hidden sm:block text-xs text-gray-400">Explainable Screening & Career Mentorship Platform</p>
        </div>
      </div>

      {/* Mode Navigation Switches */}
      <div className="flex items-center bg-gray-900/90 p-1 rounded-xl border border-gray-800 order-3 lg:order-2 w-full lg:w-auto justify-center">
        <button
          onClick={() => setActiveMode('recruiter')}
          className={`flex-1 lg:flex-initial flex items-center justify-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
            activeMode === 'recruiter'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
          }`}
        >
          <Users className="w-4 h-4 shrink-0" />
          <span>Recruiter Mode</span>
        </button>

        <button
          onClick={() => setActiveMode('student')}
          className={`flex-1 lg:flex-initial flex items-center justify-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
            activeMode === 'student'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
          }`}
        >
          <GraduationCap className="w-4 h-4 shrink-0" />
          <span>Student Mentor Mode</span>
        </button>
      </div>

      {/* Control Actions: PII Redaction Toggle, History & AI Provider */}
      <div className="flex items-center flex-wrap gap-2 sm:gap-3 order-2 lg:order-3">
        {/* PII Redaction Switch */}
        <label className="flex items-center space-x-1.5 sm:space-x-2.5 cursor-pointer bg-gray-900/60 px-2.5 sm:px-3.5 py-1.5 rounded-lg border border-gray-800 hover:border-gray-700 transition">
          <ShieldCheck className={`w-4 h-4 shrink-0 ${redactPii ? 'text-emerald-400' : 'text-gray-400'}`} />
          <span className="hidden sm:inline text-xs text-gray-300 font-medium">PII Redaction</span>
          <span className="sm:hidden text-[11px] text-gray-300 font-medium">PII</span>
          <input
            type="checkbox"
            checked={redactPii}
            onChange={(e) => setRedactPii(e.target.checked)}
            className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded bg-gray-800 border-gray-700 text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
        </label>

        {/* History Drawer Trigger */}
        <button
          onClick={onOpenHistory}
          className="flex items-center space-x-1.5 sm:space-x-2 bg-gray-800/80 hover:bg-gray-700/80 text-gray-200 text-xs px-2.5 sm:px-3.5 py-2 rounded-lg border border-gray-700 transition"
          title="Analysis History"
        >
          <History className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="hidden md:inline">Analysis History</span>
          <span className="md:hidden">History</span>
        </button>

        {/* AI Provider Settings Trigger */}
        <button
          onClick={onOpenSettings}
          className="flex items-center space-x-1.5 sm:space-x-2 bg-gray-800/80 hover:bg-gray-700/80 text-gray-200 text-xs px-2.5 sm:px-3.5 py-2 rounded-lg border border-gray-700 transition"
          title="Configure AI Provider & API Key"
        >
          <div className="relative shrink-0">
            <Settings className="w-4 h-4 text-blue-400" />
            <span
              className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${
                providerStatus?.configured ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
          </div>
          <span className="truncate max-w-[100px] sm:max-w-none">{providerStatus?.configured ? providerStatus.label : 'API Key'}</span>
        </button>
      </div>
    </header>
  );
}
