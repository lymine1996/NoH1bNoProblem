import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CHECKLIST_DATA } from '../../data/checklistData';

const TABS = [
  { id: '60-day', label: 'In 60-Day Grace Period' },
  { id: '6-month', label: '2–6 Months Left on OPT' },
  { id: 'outside-us', label: 'Applying From Abroad' },
];

export default function ActionChecklist() {
  const [checklistTab, setChecklistTab] = useState('60-day');
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (key) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="checklist" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Urgent Execution Timeline
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
          Grace Period & Transition Checklist
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Select your timeline window to track critical compliance and transition steps.
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setChecklistTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                checklistTab === tab.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {CHECKLIST_DATA[checklistTab].map((item, idx) => {
            const key = `${checklistTab}-${idx}`;
            const checked = !!checkedItems[key];
            return (
              <div
                key={key}
                onClick={() => toggleCheck(key)}
                className={`cursor-pointer flex items-start gap-3.5 p-4 rounded-2xl border transition ${
                  checked
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50 opacity-75'
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200/70 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                    checked
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'border-slate-300 dark:border-slate-600'
                  }`}
                >
                  {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <span
                  className={`text-sm ${
                    checked
                      ? 'line-through text-slate-400'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}