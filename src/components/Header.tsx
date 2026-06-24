import React from 'react';
import { Sparkles, Layers, Award, Lightbulb, Compass } from 'lucide-react';

interface HeaderProps {
  activeTab: 'inventions' | 'proposal';
  setActiveTab: (tab: 'inventions' | 'proposal') => void;
  selectedInvention: string;
  setSelectedInvention: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  selectedInvention,
  setSelectedInvention,
}) => {
  return (
    <header className="relative border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Expo Title Badge & Project Title */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-lg shadow-purple-500/20 text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                  WORLD INNOVATION EXPO 2026
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  FINAL SHOWCASE PITCH
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans">
                Design Your Own AI Helper
              </h1>
              <p className="text-sm text-slate-400 font-sans mt-0.5">
                Creative Invention Pitch Generator â Presented by Dr. Zephyr Vance
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 self-start md:self-auto bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('inventions')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'inventions'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20 font-semibold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              <span>3 Invention Pitches</span>
            </button>
            <button
              onClick={() => setActiveTab('proposal')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'proposal'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20 font-semibold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Strategic Proposal Deck</span>
            </button>
          </div>

        </div>

        {/* Invention Selector Sub-nav when in inventions tab */}
        {activeTab === 'inventions' && (
          <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
              Select Invention:
            </span>
            {[
              { id: 'snooper-scoop', name: 'ð¶ SNOOPER-SCOOPâ¢', color: 'hover:border-cyan-500/50 text-cyan-400 active-cyan' },
              { id: 'flora-sprite', name: 'ð¿ FLORA-SPRITEâ¢', color: 'hover:border-emerald-500/50 text-emerald-400 active-emerald' },
              { id: 'origami-origami', name: 'ð¥ ORIGAMI-ORIGAMIâ¢', color: 'hover:border-purple-500/50 text-purple-400 active-purple' },
            ].map((inv) => {
              const isSelected = selectedInvention === inv.id;
              return (
                <button
                  key={inv.id}
                  onClick={() => setSelectedInvention(inv.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 border flex items-center gap-2 ${
                    isSelected
                      ? inv.id === 'snooper-scoop'
                        ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-500/20 scale-105'
                        : inv.id === 'flora-sprite'
                        ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-lg shadow-emerald-500/20 scale-105'
                        : 'bg-purple-950/80 border-purple-400 text-purple-300 shadow-lg shadow-purple-500/20 scale-105'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span>{inv.name}</span>
                </button>
              );
            })}
          </div>
        )}

      </div>
    </header>
  );
};
