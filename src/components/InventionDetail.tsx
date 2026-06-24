import React from 'react';
import { Invention } from '../types';
import { 
  CheckCircle2, 
  ShieldAlert, 
  Zap, 
  Eye, 
  Sparkles, 
  Bot, 
  TrendingUp, 
  Sliders, 
  Layers, 
  Activity,
  HeartHandshake
} from 'lucide-react';

interface InventionDetailProps {
  invention: Invention;
}

// Helper to render markdown bold (**text**) as real <strong> tags
const renderFormattedText = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
};

export const InventionDetail: React.FC<InventionDetailProps> = ({ invention }) => {
  const isCyan = invention.themeColor.accent === 'cyan';
  const isEmerald = invention.themeColor.accent === 'emerald';
  const isPurple = invention.themeColor.accent === 'purple';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      
      {/* Hero Pitch Banner */}
      <div className={`relative overflow-hidden rounded-3xl border ${invention.themeColor.border} bg-slate-900/80 p-8 sm:p-12 shadow-2xl ${invention.themeColor.glowColor} mb-12 backdrop-blur-sm`}>
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-gradient-to-br opacity-10 blur-3xl pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded-lg text-xs font-mono font-bold tracking-wider uppercase border ${invention.themeColor.badgeBg}`}>
              EXPO INVENTION #{invention.id === 'snooper-scoop' ? '01' : invention.id === 'flora-sprite' ? '02' : '03'}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-slate-400" />
              <span>AI HELPER INNOVATION PITCH</span>
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-3">
            {invention.name}
          </h2>
          <p className={`text-xl sm:text-2xl font-semibold ${invention.themeColor.text} mb-6 tracking-wide`}>
            {invention.tagline}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-slate-800">
            <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
                <CheckCircle2 className={`w-4 h-4 ${invention.themeColor.text}`} />
                <span>Micro-Problem & Chore Solved</span>
              </h3>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {renderFormattedText(invention.choreSolved)}
              </p>
            </div>

            <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
                <Activity className={`w-4 h-4 ${invention.themeColor.text}`} />
                <span>AI Personality Profile</span>
              </h3>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic">
                "{renderFormattedText(invention.personality)}"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Layout for Vibrant Visuals & Ironclad Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Column: Vibrant Visual Description (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 rounded-3xl p-8 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl bg-slate-800 border ${invention.themeColor.border}`}>
                  <Eye className={`w-6 h-6 ${invention.themeColor.text}`} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Vibrant Visual Description
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    High-definition aesthetic specifications for artist sketching
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800 text-slate-300">
                SKETCH READY
              </span>
            </div>

            <div className="space-y-5 text-sm sm:text-base">
              
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-800/60">
                <div className="shrink-0 font-mono text-xs font-bold uppercase text-slate-400 w-28 sm:w-36 pt-0.5">
                  **Shape & Size**:
                </div>
                <div className="text-slate-200 leading-relaxed">
                  {renderFormattedText(invention.visual.shapeSize)}
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-800/60">
                <div className="shrink-0 font-mono text-xs font-bold uppercase text-slate-400 w-28 sm:w-36 pt-0.5">
                  **Materials & Textures**:
                </div>
                <div className="text-slate-200 leading-relaxed">
                  {renderFormattedText(invention.visual.materialsTexture)}
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-800/60">
                <div className="shrink-0 font-mono text-xs font-bold uppercase text-slate-400 w-28 sm:w-36 pt-0.5">
                  **Colors & Lighting**:
                </div>
                <div className="text-slate-200 leading-relaxed">
                  {renderFormattedText(invention.visual.colorsLighting)}
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-800/60">
                <div className="shrink-0 font-mono text-xs font-bold uppercase text-slate-400 w-28 sm:w-36 pt-0.5">
                  **Movement Style**:
                </div>
                <div className="text-slate-200 leading-relaxed">
                  {renderFormattedText(invention.visual.movementStyle)}
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-2xl bg-slate-950/50 border border-slate-800/60">
                <div className="shrink-0 font-mono text-xs font-bold uppercase text-slate-400 w-28 sm:w-36 pt-0.5">
                  **Unique Features**:
                </div>
                <div className="text-slate-200 leading-relaxed">
                  {renderFormattedText(invention.visual.uniqueFeatures)}
                </div>
              </div>

            </div>

            {/* Artist Sketch Concept Box */}
            <div className={`mt-6 p-5 rounded-2xl border border-dashed ${invention.themeColor.border} bg-slate-950/80`}>
              <div className="flex items-center gap-2 mb-2 text-xs font-mono uppercase font-semibold text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Artist Sketch Concept Summary</span>
              </div>
              <p className="text-slate-300 text-sm italic">
                "{invention.visual.summarySketch}"
              </p>
            </div>

          </div>
        </div>

        {/* Right Column: Exactly Two Ironclad Rules (5 cols) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          
          <div className="bg-slate-900/90 rounded-3xl p-8 border border-slate-800 shadow-xl flex-1 flex flex-col justify-start">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <ShieldAlert className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Ironclad Rules (Exactly 2)
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    Hardcoded operational protocols for speed, fairness & safety
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                MANDATORY
              </span>
            </div>

            <div className="space-y-6 flex-1 flex flex-col justify-center">
              
              {/* Rule 1 */}
              <div className="relative p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all shadow-md group">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-sm font-bold text-amber-400 font-mono">
                    **{invention.rules[0].title}**
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                    {invention.rules[0].badge}
                  </span>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {renderFormattedText(invention.rules[0].description)}
                </p>
              </div>

              {/* Rule 2 */}
              <div className="relative p-6 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all shadow-md group">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-sm font-bold text-amber-400 font-mono">
                    **{invention.rules[1].title}**
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                    {invention.rules[1].badge}
                  </span>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {renderFormattedText(invention.rules[1].description)}
                </p>
              </div>

            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 text-xs text-slate-500 font-mono flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Guarantees 100% fairness across all residents and pet right-of-way.</span>
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Section: Core Features Bullet Points & Expo Market Pitch */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Core Features (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900/90 rounded-3xl p-8 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-800">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30">
              <Sliders className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Key Technical Capabilities
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Easy-to-read bulleted feature breakdown
              </p>
            </div>
          </div>

          <ul className="space-y-4">
            {invention.coreFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800/60">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${invention.themeColor.bg} ${invention.themeColor.text} text-xs font-bold font-mono mt-0.5`}>
                  â£
                </span>
                <span className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  {renderFormattedText(feature)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Expo Market Potential (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900/90 rounded-3xl p-8 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-slate-800">
              <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Market Potential & Target Demographic
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Showcase proposal analysis for judges
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">
                  **Target Demographic**:
                </h4>
                <p className="text-slate-200">
                  {invention.marketPotential.demographic}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">
                  **Estimated Market Opportunity**:
                </h4>
                <p className={`font-mono font-bold ${invention.themeColor.text}`}>
                  {invention.marketPotential.marketSize}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-1">
                  **Innovation Disruption**:
                </h4>
                <p className="text-slate-300">
                  {invention.marketPotential.disruptionSector}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-slate-950 to-slate-900 border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500" />
            <p className="text-lg sm:text-xl font-extrabold text-white font-sans tracking-wide leading-snug">
              {invention.marketPotential.pitchQuote}
            </p>
            <span className="block text-xs text-slate-500 font-mono mt-2 uppercase">
              â Expo Live Presentation Pitch Statement
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
