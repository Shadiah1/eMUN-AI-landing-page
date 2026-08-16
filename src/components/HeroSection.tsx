import React, { useState } from 'react';
import { 
  Droplet, 
  Moon, 
  Pill, 
  Activity, 
  Heart, 
  Sparkles, 
  ArrowRight, 
  Shield, 
  BrainCircuit, 
  AlertCircle,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { HERO_CONTENT } from '../data/content';
import { mascotImg } from '../assets/images';

interface HeroSectionProps {
  onOpenDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemo }) => {
  const [activeBadge, setActiveBadge] = useState<string | null>(null);

  const biomarkerBadges = [
    {
      id: 'hydration',
      label: 'Hydration Target',
      value: '2.4L / 3.0L',
      status: '80% Goal Reached',
      note: 'Crucial for sickle cell blood flow and preventing vaso-occlusion',
      icon: Droplet,
      color: 'text-cyan-600 bg-cyan-50 border-cyan-200',
      position: 'top-4 -left-6 sm:-left-12',
    },
    {
      id: 'sleep',
      label: 'Sleep Quality',
      value: '7.8 hrs',
      status: 'Restful Sleep',
      note: 'Consistent deep rest lowers inflammatory and pain stress markers',
      icon: Moon,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
      position: 'top-28 -right-4 sm:-right-10',
    },
    {
      id: 'symptoms',
      label: 'Pain & Symptoms',
      value: 'Level 1 / 10',
      status: 'Mild Joint Stiffness',
      note: 'Monitored via 1-tap emoji scale and body zone mapping',
      icon: AlertCircle,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
      position: 'bottom-28 -left-6 sm:-left-10',
    },
    {
      id: 'medication',
      label: 'Daily Medication',
      value: 'Adherent',
      status: 'Folic Acid & Hydroxyurea',
      note: 'Gamified streak tracking ensures routine adherence',
      icon: Pill,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      position: 'bottom-6 -right-6 sm:-right-8',
    },
    {
      id: 'heart_activity',
      label: 'Resting Heart Rate',
      value: '72 bpm',
      status: 'Optimal Baseline',
      note: 'Future-ready for low-cost wearable sensor streams',
      icon: Heart,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
      position: '-bottom-4 left-1/4',
    },
  ];

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-radial from-teal-50/70 via-[#F8FAFC] to-[#F8FAFC]">
      {/* Background Decorative Grid & Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-teal-200/20 via-cyan-100/10 to-transparent blur-3xl rounded-full" />
        <div className="absolute -top-24 right-10 w-72 h-72 bg-amber-100/30 rounded-full blur-2xl" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-teal-100/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Subheadline, CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Origin & Category Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-teal-200/80 shadow-xs text-xs font-semibold text-slate-800">
              <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
              <span className="text-teal-700 font-bold">Uganda-Born</span>
              <span className="text-slate-300">•</span>
              <span>Global Sickle Cell & Chronic Care AI</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 font-outfit leading-[1.12]">
              Meet eMuN — <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-700 to-cyan-700">
                Your AI Health Companion.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Turning everyday health data into personalized insights and meaningful action.
            </p>

            {/* Core Description summary */}
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl mx-auto lg:mx-0">
              eMuN combines conversational AI, the friendly <strong className="text-slate-800 font-semibold">eMuN Doctor mascot</strong>, gamified daily tracking, and wearable data to uncover everyday patterns — supporting patients, caregivers, and doctors between hospital visits.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="hero-try-emun-btn"
                onClick={onOpenDemo}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-base shadow-md shadow-teal-600/25 hover:shadow-lg hover:shadow-teal-600/35 active:scale-[0.99] transition-all cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>Try eMuN Simulator</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                id="hero-explore-research-btn"
                href="#research"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-base shadow-xs hover:border-slate-300 transition-all"
              >
                <FileText className="w-4 h-4 text-teal-600" />
                <span>Explore the Research</span>
              </a>
            </div>

            {/* Trust and Safety Micro-banner */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Non-emergency decision support</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-teal-600" />
                <span>Works alongside clinicians</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BrainCircuit className="w-4 h-4 text-teal-600" />
                <span>Conversational & Emoji-based</span>
              </div>
            </div>

            {/* Live Stats Bar */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-200/80">
              {HERO_CONTENT.stats.map((stat, i) => (
                <div key={i} className="bg-white/80 backdrop-blur-xs p-3 rounded-xl border border-slate-200/60 shadow-xs">
                  <div className="text-xs font-medium text-slate-500 truncate">{stat.label}</div>
                  <div className="text-lg sm:text-xl font-bold text-slate-900 font-outfit text-teal-700">{stat.value}</div>
                  <div className="text-[11px] text-slate-400 truncate">{stat.suffix}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Mascot Visual with Floating Biomarker Badges */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[420px] aspect-4/5 sm:aspect-square flex items-center justify-center">
              
              {/* Soft Ambient Rings */}
              <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-teal-300/30 via-cyan-200/20 to-amber-200/30 blur-2xl animate-pulse" />
              <div className="absolute inset-10 rounded-full border border-teal-200/60 border-dashed animate-[spin_60s_linear_infinite]" />
              
              {/* Central Mascot Card Frame */}
              <div className="relative z-10 w-64 sm:w-80 h-72 sm:h-96 rounded-3xl bg-gradient-to-b from-teal-500/10 via-white to-white border-2 border-teal-500/20 p-2 shadow-xl shadow-teal-900/5 flex flex-col items-center justify-center overflow-visible">
                
                {/* Mascot Image */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <img
                    src={mascotImg}
                    alt="eMuN Doctor Mascot - AI Health Companion"
                    className="w-full h-full object-contain drop-shadow-xl transform hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* African Wax Print Cultural Accent Ribbon Badge */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/90 text-white text-[11px] font-semibold flex items-center gap-1.5 shadow-md whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span>eMuN Doctor AI</span>
                  </div>
                </div>
              </div>

              {/* Floating Interactive Health Data Badges */}
              {biomarkerBadges.map((badge) => {
                const IconComponent = badge.icon;
                const isHovered = activeBadge === badge.id;
                
                return (
                  <div
                    key={badge.id}
                    className={`absolute z-20 ${badge.position} transition-all duration-300 transform hover:scale-110 cursor-pointer`}
                    onMouseEnter={() => setActiveBadge(badge.id)}
                    onMouseLeave={() => setActiveBadge(null)}
                    onClick={() => setActiveBadge(activeBadge === badge.id ? null : badge.id)}
                  >
                    <div className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border shadow-md ${badge.color} transition-all`}>
                      <div className="p-1.5 rounded-lg bg-white shadow-xs">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div className="text-left">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{badge.label}</div>
                        <div className="text-xs font-extrabold text-slate-900">{badge.value}</div>
                      </div>
                    </div>

                    {/* Popover Detail on Hover */}
                    {isHovered && (
                      <div className="absolute left-0 bottom-full mb-2 w-48 p-2.5 rounded-xl bg-slate-900 text-white text-[11px] shadow-xl z-30 pointer-events-none animate-in fade-in zoom-in-95">
                        <p className="font-semibold text-teal-300">{badge.status}</p>
                        <p className="text-slate-300 mt-0.5 text-[10px] leading-tight">{badge.note}</p>
                      </div>
                    )}
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
