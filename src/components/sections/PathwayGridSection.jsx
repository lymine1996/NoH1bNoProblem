import React from 'react';
import PathwayCard from '../ui/PathwayCard';

export default function PathwayGridSection({
  id,
  eyebrow,
  title,
  description,
  pathways,
  onSelectPathway,
  filterOptions,
  activeFilter,
  onFilterChange,
  variant = 'default',
}) {
  const isAlternateBg = variant === 'alternate';

  return (
    <section
      id={id}
      className={
        isAlternateBg
          ? 'bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/70 dark:border-slate-800/70 py-20'
          : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24'
      }
    >
      <div className={isAlternateBg ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' : ''}>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span
              className={`text-xs font-bold uppercase tracking-wider ${
                isAlternateBg
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-indigo-600 dark:text-indigo-400'
              }`}
            >
              {eyebrow}
            </span>
            <h2 className="text-3xl font-extrabold mt-1">{title}</h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-2 max-w-2xl">
              {description}
            </p>
          </div>

          {filterOptions && (
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => onFilterChange(option)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                    activeFilter === option
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pathways.map((pathway) => (
            <PathwayCard
              key={pathway.id}
              pathway={pathway}
              onSelect={onSelectPathway}
            />
          ))}
        </div>
      </div>
    </section>
  );
}