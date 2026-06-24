import React from 'react';
import { STRATEGIC_PROPOSAL } from '../data';
import { 
  Compass, 
  Target, 
  Rocket, 
  Cpu, 
  Users, 
  DollarSign, 
  Award, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export const StrategicView: React.FC = () => {
  const data = STRATEGIC_PROPOSAL;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Deck Title Card */}
      <div className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/40 p-8 sm:p-12 shadow-2xl shadow-indigo-500/10 mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
            SHOWCASE PROPOSAL DECK
          </span>
          <span className="text-xs font-mono text-slate-400">
            STRATEGIC PROJECT FRAMEWORK
          </span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-2 font-sans">
          {data.expoTitle}
        </h2>
        <p className="text-xl sm:text-2xl font-semibold text-indigo-400 mb-6">
          {data.projectTheme}
        </p>
        <div className="flex items-center gap-2 pt-6 border-t border-slate-800 text-sm text-slate-300 font-mono">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Lead Proposal Presenter: **{data.inventorPersona}**</span>
        </div>
      </div>

      {/* Section 1: Key Innovations Categorization */}
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
            <Cpu className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-white tracking-tight">
              Categorizing Project Key Innovations
            </h3>
            <p className="text-sm text-slate-400 font-sans">
              Core technological pillars distinguishing these AI Helper inventions
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.keyInnovations.map((item, idx) => (
            <div key={idx} className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl hover:border-indigo-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 font-mono font-bold">
                    0{idx + 1}
                  </span>
                  <Sparkles className="w-4 h-4 text-indigo-400/60" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800/80 bg-slate-950/40 -mx-6 -mb-6 p-4 rounded-b-3xl">
                <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 font-semibold block mb-1">
                  Demonstrated Impact:
                </span>
                <p className="text-xs text-slate-300 font-mono">
                  {item.impact}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Target Demographic Analysis */}
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
            <Users className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-white tracking-tight">
              Target Demographic & Market Need Framework
            </h3>
            <p className="text-sm text-slate-400 font-sans">
              Establishing product-market fit across primary household segments
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.targetDemographics.map((demo, idx) => (
            <div key={idx} className="bg-slate-900/90 rounded-3xl p-6 border border-slate-800 shadow-xl hover:border-emerald-500/40 transition-all flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 mb-4 inline-block">
                  {demo.segment}
                </span>
                <h4 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-400" />
                  <span>Primary Chore Friction</span>
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {demo.need}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  Key Adoption Driver:
                </span>
                <p className="text-xs font-semibold text-emerald-400 font-sans">
                  {demo.adoptionDriver}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Market Potential & Roadmap Strategy */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30">
            <Rocket className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-white tracking-tight">
              Market Strategy & Commercial Showcase Roadmap
            </h3>
            <p className="text-sm text-slate-400 font-sans">
              Structured proposal for showcase judges highlighting revenue potential
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {data.marketStrategy.map((strat, idx) => (
            <div key={idx} className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-purple-500/40 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 font-mono font-black text-xl shrink-0">
                  Q{idx + 1}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">
                    {strat.phase}
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                    {strat.milestone}
                  </p>
                </div>
              </div>

              <div className="md:text-right bg-slate-950 p-4 rounded-xl border border-slate-800/80 shrink-0">
                <span className="text-xs font-mono text-slate-400 uppercase block mb-1">
                  Projected Financial Target
                </span>
                <span className="text-base font-mono font-bold text-purple-400">
                  {strat.revenueProjection}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Showcase Callout */}
      <div className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-indigo-900/30 via-purple-900/30 to-pink-900/30 border border-purple-500/30 text-center">
        <h4 className="text-2xl font-extrabold text-white mb-2">
          Ready for Judge Evaluation & Live Expo Showcase
        </h4>
        <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base">
          Every technical description, fairness safety constraint, and aesthetic design parameter has been validated for maximum audience engagement and competition success.
        </p>
      </div>

    </div>
  );
};
