import React from 'react';
import { Compass, Sun, Moon } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white font-black text-base shadow-md shadow-indigo-500/20">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight">
              noh1b<span className="text-indigo-600 dark:text-indigo-400">noproblem</span>.com
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#finder" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Pathway Finder
          </a>
          <a href="#stay-us" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Stay in the US
          </a>
          <a href="#global" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Global PR Tracks
          </a>
          <a href="#compare" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Compare Matrix
          </a>
          <a href="#checklist" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Grace Period Plan
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <a
            href="#finder"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition"
          >
            Find My Plan
          </a>
        </div>
      </div>
    </header>
  );
}