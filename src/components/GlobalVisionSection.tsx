import React from 'react';
import { Globe, MapPin, Sparkles, Compass, ShieldCheck, HeartPulse } from 'lucide-react';
import { GLOBAL_VISION } from '../data/content';

export const GlobalVisionSection: React.FC = () => {
  return (
    <section id="global-vision" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-950 border border-teal-500/30 text-teal-300 text-xs font-semibold">
            <Globe className="w-3.5 h-3.5" />
            <span>Universal Chronic Care Mission</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight text-white">
            {GLOBAL_VISION.headline}
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {GLOBAL_VISION.subtext}
          </p>
        </div>

        {/* Global Connection Interactive Map / Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GLOBAL_VISION.pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-teal-400/50 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="p-2.5 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-bold text-teal-400 font-mono">
                    {pillar.sub}
                  </span>
                </div>

                <div className="text-2xl sm:text-3xl font-extrabold text-white font-outfit">
                  {pillar.stat}
                </div>

                <h3 className="text-base font-bold text-slate-100 mt-1 group-hover:text-teal-300 transition-colors">
                  {pillar.region}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 mt-2.5 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-[11px] text-teal-300/80 flex items-center gap-1.5 font-medium">
                <HeartPulse className="w-3.5 h-3.5 text-teal-400" />
                <span>Context-specific adaptation</span>
              </div>
            </div>
          ))}
        </div>

        {/* African Origin Leadership Statement Card */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-teal-950/80 via-slate-800 to-slate-900 border border-teal-500/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <div className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Africa Leading Health-AI Innovation</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-outfit text-white">
                Solving the Hardest Constraints First Creates Globally Resilient Software
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                By designing for low-bandwidth mobile networks, multi-dialect conversational inputs, and high clinical patient volumes at Mulago, eMuN is inherently more resilient, cost-effective, and human-friendly than legacy Western health platforms.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left w-full sm:w-auto">
                <div className="text-sm font-bold text-teal-300 font-outfit">Uganda Innovation Hub</div>
                <div className="text-xs text-slate-400 mt-0.5">Kampala • East Africa • Global Reach</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
