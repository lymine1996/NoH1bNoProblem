import React, { useState, useMemo } from 'react';
import { Compass, ArrowRight } from 'lucide-react';
import { getRecommendedPathways } from '../../utils/recommendationEngine';

export default function PathwayFinder({ allPathways, onSelectPathway }) {
  const [answers, setAnswers] = useState({
    status: 'f1-opt',
    education: 'masters',
    experience: '2-4',
    goal: 'stay-us',
  });

  const recommended = useMemo(
    () => getRecommendedPathways(answers, allPathways),
    [answers, allPathways]
  );

  return (
    <section id="finder" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-xl shadow-slate-200/40 dark:shadow-none">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Interactive Decision Engine
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              60-Second Pathway Finder
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Select your current profile to surface your highest-probability visa and PR tracks.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-2 rounded-xl">
            <Compass className="w-4 h-4" /> Live Match Ranking
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              1. Current Status
            </label>
            <select
              value={answers.status}
              onChange={(e) => setAnswers({ ...answers, status: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="f1-opt">F-1 Student / OPT / STEM OPT</option>
              <option value="h1b-layoff">H-1B (60-Day Grace / Layoff)</option>
              <option value="outside-us">Outside the United States</option>
              <option value="treaty-citizen">Citizen of CA / MX / AU / SG / CL</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              2. Highest Degree
            </label>
            <select
              value={answers.education}
              onChange={(e) => setAnswers({ ...answers, education: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="bachelors">Bachelor’s Degree</option>
              <option value="masters">Master’s Degree (STEM / MBA)</option>
              <option value="phd">PhD / Doctorate</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              3. Full-Time Experience
            </label>
            <select
              value={answers.experience}
              onChange={(e) => setAnswers({ ...answers, experience: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="0-1">0–1 Years</option>
              <option value="2-4">2–4 Years</option>
              <option value="5plus">5+ Years / Senior / Founder</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              4. Primary Goal
            </label>
            <select
              value={answers.goal}
              onChange={(e) => setAnswers({ ...answers, goal: e.target.value })}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="stay-us">Stay & Work in the US Immediately</option>
              <option value="fast-pr">Fast Permanent Residency Abroad</option>
              <option value="both">Open to Both US & Global Hubs</option>
            </select>
          </div>
        </div>

        {/* Recommended Cards */}
        <div className="mt-8">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
            Top 4 Recommended Pathways For Your Profile
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recommended.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => onSelectPathway(item)}
                className="cursor-pointer rounded-2xl border border-indigo-200/70 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 p-4 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition"
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    #{idx + 1} Match
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {item.flag || '🇺🇸'}
                  </span>
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">
                  {item.title}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {item.timeline}
                </div>
                <div className="mt-3 text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  View Blueprint <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}