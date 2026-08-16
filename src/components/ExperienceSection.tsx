import React from 'react';
import { 
  Sparkles, 
  MessageSquareHeart, 
  Flame, 
  LineChart, 
  Droplet, 
  Moon, 
  Pill, 
  HeartHandshake, 
  ShieldCheck,
  CheckCircle,
  Lightbulb
} from 'lucide-react';
import { AppSimulator } from './AppSimulator';
import { mockupsImg } from '../assets/images';

export const ExperienceSection: React.FC = () => {
  const features = [
    {
      title: "Empathetic AI Chat with eMuN Doctor",
      desc: "Our friendly turquoise sheep mascot guides patients through everyday concerns in culturally tuned, plain language with zero clinical intimidation.",
      icon: MessageSquareHeart,
      color: "text-teal-600 bg-teal-50 border-teal-200"
    },
    {
      title: "Gamified Daily Check-ins & Streaks",
      desc: "Earn XP points and build consistency streaks across hydration, medication, and sleep. Turns health management into an uplifting ritual.",
      icon: Flame,
      color: "text-amber-600 bg-amber-50 border-amber-200"
    },
    {
      title: "Interactive Health Journey & Biomarker Map",
      desc: "Visualizes longitudinal patterns of sleep quality, hydration volume, temperature drops, and pain sensations over weeks and months.",
      icon: LineChart,
      color: "text-blue-600 bg-blue-50 border-blue-200"
    },
    {
      title: "Contextual Predictions & Risk Alerts",
      desc: "Correlates local weather swings and fluid deficits to warn patients before severe vaso-occlusive pain crises take root.",
      icon: Lightbulb,
      color: "text-purple-600 bg-purple-50 border-purple-200"
    },
    {
      title: "Actionable Clinician Summaries",
      desc: "Generates clear, structured health summaries ready to share with doctors during routine hospital visits, bridging the 90-day communication gap.",
      icon: HeartHandshake,
      color: "text-emerald-600 bg-emerald-50 border-emerald-200"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white border-y border-slate-200/80 relative overflow-hidden">
      {/* Soft Glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-cyan-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Live Demo</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
            The eMuN Experience in Your Hands
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Experience how eMuN feels in daily life. Interact directly with the simulated mobile companion below — chat with Dr. eMuN, log water, and explore proactive insights.
          </p>
        </div>

        {/* Interactive Simulator + Feature Breakdown */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Mobile Simulator */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="w-full flex justify-center">
              <AppSimulator />
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 font-medium text-center">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Interactive Simulator: Tap buttons, switch tabs, and type messages above!</span>
            </div>
          </div>

          {/* Right Column: Key Experience Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-teal-700 uppercase tracking-wider">
                Human-Centered Digital Health
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-outfit">
                Designed to Delight, Built to Protect
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Sickle cell management is emotionally and physically taxing. eMuN removes clinical friction by blending gamified micro-rituals with rigorous data modeling.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 hover:border-teal-300 hover:shadow-xs transition-all flex items-start gap-4"
                  >
                    <div className={`p-2.5 rounded-xl border shrink-0 ${feat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{feat.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Design Mockups Banner Strip */}
            <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200/80 flex items-center gap-4">
              <img
                src={mockupsImg}
                alt="eMuN App Mockups"
                className="w-24 h-16 object-cover rounded-xl border border-teal-200 shadow-xs shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="text-xs text-teal-950">
                <span className="font-bold block text-slate-900">Modern Mobile-First Design</span>
                <span>Optimized for low-bandwidth environments, offline caching, and battery efficiency.</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
