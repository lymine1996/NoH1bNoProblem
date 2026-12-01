import React, { useState, useMemo } from 'react';
import { US_PATHWAYS } from './data/usPathways';
import { GLOBAL_PATHWAYS } from './data/globalPathways';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import PathwayFinder from './components/sections/PathwayFinder';
import PathwayGridSection from './components/sections/PathwayGridSection';
import ComparisonMatrix from './components/sections/ComparisonMatrix';
import ActionChecklist from './components/sections/ActionChecklist';
import PathwayModal from './components/ui/PathwayModal';

const COUNTRY_FILTERS = ['All', 'Canada', 'Australia', 'United Kingdom', 'New Zealand', 'Germany & Ireland'];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPathway, setSelectedPathway] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');

  const allPathways = useMemo(() => [...US_PATHWAYS, ...GLOBAL_PATHWAYS], []);

  const filteredUS = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return US_PATHWAYS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredGlobal = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return GLOBAL_PATHWAYS.filter((p) => {
      const matchesCountry = countryFilter === 'All' || p.country === countryFilter;
      const matchesSearch =
        p.title.toLowerCase().includes(q) ||
        p.country.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q);
      return matchesCountry && matchesSearch;
    });
  }, [searchQuery, countryFilter]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 font-sans">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

        <PathwayFinder allPathways={allPathways} onSelectPathway={setSelectedPathway} />

        <PathwayGridSection
          id="stay-us"
          eyebrow="Track 01 • Domestic Continuity"
          title="Options to Stay & Work Inside the US"
          description="Six legal pathways that bypass the annual H-1B lottery cap—ranging from cap-exempt institutions and accredited Day 1 CPT programs to extraordinary ability and self-petition green cards."
          pathways={filteredUS}
          onSelectPathway={setSelectedPathway}
          variant="default"
        />

        <PathwayGridSection
          id="global"
          eyebrow="Track 02 • International Mobility"
          title="Immigrant-Friendly Countries & Fast PR Programs"
          description="Turn your US degree and work experience into permanent residency in 6–12 months—with clear 3-to-5 year paths to citizenship."
          pathways={filteredGlobal}
          onSelectPathway={setSelectedPathway}
          filterOptions={COUNTRY_FILTERS}
          activeFilter={countryFilter}
          onFilterChange={setCountryFilter}
          variant="alternate"
        />

        <ComparisonMatrix />

        <ActionChecklist />

        <Footer />

        <PathwayModal pathway={selectedPathway} onClose={() => setSelectedPathway(null)} />
      </div>
    </div>
  );
}