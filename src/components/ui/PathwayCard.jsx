import React from 'react';
import { Clock, Briefcase, Award, CheckCircle2, ArrowRight } from 'lucide-react';

export default function PathwayCard({ pathway, onSelect }) {
  return (
    <div
      onClick={() => onSelect(pathway)}
      className="group cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:shadow-xl hover:border-indigo-400 dark:hover:border-indigo-500 transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
            {pathway.flag ? `${pathway.flag} ${pathway.country}` : '🇺🇸 United States'}
          </span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300">
            {pathway.badge}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          {pathway.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
          {pathway.subtitle}
        </p>

        <div className="mt-5 space-y-2 border-t border-slate-100 dark:border-slate-800 pt-4 text-xs">
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5" /> Timeline
            </span>
            <span className="font-semibold">{pathway.timeline}</span>
          </div>
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Briefcase className="w-3.5 h-3.5" /> Work Rights
            </span>
            <span className="font-semibold text-right max-w-[170px] truncate">{pathway.workAuth}</span>
          </div>
          <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Award className="w-3.5 h-3.5" /> PR / Long-Term
            </span>
            <span className="font-semibold text-right max-w-[170px] truncate">{pathway.prTrack}</span>
          </div>
        </div>

        <ul className="mt-4 space-y-1.5">
          {pathway.highlights.slice(0, 2).map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span className="line-clamp-2">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
        <span>Explore eligibility & action steps</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
}