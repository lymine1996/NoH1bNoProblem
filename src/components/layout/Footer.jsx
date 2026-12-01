import React from 'react';
import { Compass, AlertTriangle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Compass className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-base">
              noh1b<span className="text-indigo-600 dark:text-indigo-400">noproblem</span>.com
            </span>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-medium text-slate-500 dark:text-slate-400">
            <a href="#stay-us" className="hover:text-indigo-600">Cap-Exempt H-1B</a>
            <a href="#stay-us" className="hover:text-indigo-600">Day 1 CPT</a>
            <a href="#stay-us" className="hover:text-indigo-600">O-1A & EB-2 NIW</a>
            <a href="#global" className="hover:text-indigo-600">Canada Express Entry</a>
            <a href="#global" className="hover:text-indigo-600">UK Global Talent</a>
            <a href="#global" className="hover:text-indigo-600">Australia 189/190</a>
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p>
            <strong>Educational Resource Disclaimer:</strong> noh1bnoproblem.com provides structured information for educational and career planning purposes only and does not constitute formal legal advice. Immigration policies, CRS cutoffs, and USCIS adjudications change frequently—always consult a qualified immigration attorney or regulated migration agent before filing petitions or enrolling in academic programs.
          </p>
        </div>
      </div>
    </footer>
  );
}