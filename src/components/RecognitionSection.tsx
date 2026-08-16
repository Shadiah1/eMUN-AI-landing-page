import React from 'react';
import { Trophy, Award, Building2, Rocket, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { RECOGNITIONS } from '../data/content';

export const RecognitionSection: React.FC = () => {
  return (
    <section id="recognition" className="py-20 bg-white border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5 text-amber-600" />
            <span>Honors & Ecosystem Milestones</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
            Recognized for Impact & Innovation
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Honoring verified milestone achievements while maintaining complete transparency regarding ongoing development programs.
          </p>
        </div>

        {/* Featured Award Showcase Card: Junior Achievement Uganda Afriinnovate Challenge */}
        <div className="mt-12 bg-gradient-to-r from-amber-500/10 via-teal-500/10 to-transparent p-6 sm:p-8 rounded-3xl border-2 border-amber-300/80 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-xs">
                  <Trophy className="w-3.5 h-3.5" />
                  Verified Winner
                </span>
                <span className="text-xs font-semibold text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                  Junior Achievement Uganda
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
                Afriinnovate Challenge Award — US$ 2,500
              </h3>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                Awarded top honors and non-dilutive seed capital in the prestigious Afriinnovate Challenge organized by Junior Achievement Uganda, recognizing eMuN AI's potential to revolutionize sickle cell disease management through accessible mobile AI.
              </p>

              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 pt-1">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Funds directly deployed toward initial patient UX prototyping and field research</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <div className="p-5 rounded-2xl bg-white shadow-md border border-amber-200 text-center w-full sm:w-auto">
                <div className="text-3xl font-black text-amber-600 font-outfit">$2,500 USD</div>
                <div className="text-xs font-bold text-slate-800 mt-1">Innovation Prize Award</div>
                <div className="text-[11px] text-slate-400 mt-0.5">Afriinnovate Challenge</div>
              </div>
            </div>

          </div>
        </div>

        {/* Additional Ecosystem Programs & Pipeline */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2.5 rounded-xl bg-teal-100 text-teal-800">
                  <Building2 className="w-5 h-5" />
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                  Incubation & Mentorship
                </span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 font-outfit">
                Makerere Innovation & Incubation Centre (MIIC)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Admitted into MIIC's health-tech portfolio at Makerere University, receiving structured venture guidance, clinical mentorship, and infrastructure validation.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/60 text-xs text-slate-500 font-medium flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>Active Ecosystem Partnership</span>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="p-2.5 rounded-xl bg-indigo-100 text-indigo-800">
                  <Rocket className="w-5 h-5" />
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200">
                  Active Pipeline
                </span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 font-outfit">
                Global Health Acceleration & Grant Pipeline
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                Currently engaged in competitive global health innovation applications, research grant proposals, and fellowship pipelines across Africa and North America.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/60 text-xs text-slate-500 font-medium flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Ongoing Development & Submissions</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
