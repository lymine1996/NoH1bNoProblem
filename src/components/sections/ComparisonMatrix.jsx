import React from 'react';
import { COMPARISON_ROWS } from '../../data/comparisonData';

export default function ComparisonMatrix() {
  return (
    <section id="compare" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Side-by-Side Matrix
        </span>
        <h2 className="text-3xl font-extrabold mt-1">Compare US vs. Global Pathways</h2>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-xs uppercase tracking-wider text-slate-500">
              <th className="py-4 px-5 font-bold">Pathway</th>
              <th className="py-4 px-5 font-bold">Country</th>
              <th className="py-4 px-5 font-bold">Lottery Risk</th>
              <th className="py-4 px-5 font-bold">Est. Timeline</th>
              <th className="py-4 px-5 font-bold">Job Offer</th>
              <th className="py-4 px-5 font-bold">Permanent Residency</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {COMPARISON_ROWS.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                <td className="py-4 px-5 font-bold text-slate-900 dark:text-white">{row.pathway}</td>
                <td className="py-4 px-5 text-slate-600 dark:text-slate-300">{row.country}</td>
                <td className="py-4 px-5">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300">
                    {row.lottery}
                  </span>
                </td>
                <td className="py-4 px-5 text-slate-600 dark:text-slate-300">{row.timeline}</td>
                <td className="py-4 px-5 text-slate-600 dark:text-slate-300">{row.jobOffer}</td>
                <td className="py-4 px-5 font-medium text-indigo-600 dark:text-indigo-400">{row.prPath}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}