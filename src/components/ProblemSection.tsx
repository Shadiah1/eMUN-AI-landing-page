import React from 'react';
import { 
  ClockAlert, 
  FileSpreadsheet, 
  CloudRain, 
  UsersRound, 
  AlertTriangle, 
  ShieldAlert,
  HelpCircle
} from 'lucide-react';
import { PROBLEM_POINTS } from '../data/content';

export const ProblemSection: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    ClockAlert: <ClockAlert className="w-6 h-6 text-rose-600" />,
    FileX2: <FileSpreadsheet className="w-6 h-6 text-amber-600" />,
    CloudSunRain: <CloudRain className="w-6 h-6 text-blue-600" />,
    UsersRound: <UsersRound className="w-6 h-6 text-purple-600" />,
  };

  return (
    <section id="about" className="py-20 bg-white border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>The Chronic Care & Sickle Cell Challenge</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
            The Critical Gap Between Hospital Visits
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            People living with sickle cell disease experience continuous physiological shifts every day. Yet, the current healthcare system only captures snapshots during clinic appointments months apart.
          </p>
        </div>

        {/* 4 Problem Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROBLEM_POINTS.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200/80 hover:border-teal-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-white shadow-xs border border-slate-100 group-hover:scale-105 transition-transform">
                    {iconMap[item.icon] || <ShieldAlert className="w-6 h-6 text-teal-600" />}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-200/70 text-slate-700">
                    {item.tag}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-900 transition-colors">
                  {item.title}
                </h3>
                
                <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span>Impacts chronic stability and crisis prevention</span>
              </div>
            </div>
          ))}
        </div>

        {/* Real-World Context Callout Card */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            <div className="lg:col-span-8 space-y-2">
              <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" />
                <span>Why Vaso-Occlusive Crises (VOC) Need Everyday Vigilance</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-outfit">
                Dehydration, temperature drops, and sleep debt build silently.
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                A sudden 5°C evening chill in Kampala or a long school day without adequate water can trigger sickle-shaped red blood cells to clump and block capillaries within hours. Early micro-adjustments can change the entire outcome.
              </p>
            </div>
            
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <div className="px-5 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-left w-full sm:w-auto">
                <div className="text-2xl font-black text-teal-300 font-outfit">&lt; 90 Seconds</div>
                <div className="text-xs text-slate-200 mt-0.5">eMuN Daily Check-in Time to bridge the gap</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
