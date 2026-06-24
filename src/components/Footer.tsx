import React from 'react';
import { Sparkles, Bot, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-900 bg-slate-950 py-10 mt-20 text-slate-400 text-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/30 text-indigo-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="font-bold text-white tracking-wide">
              Design Your Own AI Helper â Showcase Pitch Deck
            </p>
            <p className="text-xs text-slate-500 font-mono">
              Presented at World Innovation Expo 2026 â Futuristic Domestic Architect Track
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
            <Bot className="w-3.5 h-3.5 text-cyan-400" />
            <span>3 Unique Inventions</span>
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span>Market Ready</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
