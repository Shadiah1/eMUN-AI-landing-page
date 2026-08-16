import React from 'react';
import { HeartHandshake, Sparkles, ArrowRight, Shield, Users, Lightbulb, Compass } from 'lucide-react';
import { MOTHER_ORG_INFO } from '../data/content';

export const MotherOrgSection: React.FC = () => {
  return (
    <section id="mother-org" className="py-20 bg-[#F6F7FB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
            <span>Grassroots Roots & Lineage</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
            Community-Rooted, Globally Scaled
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            eMuN was born from the direct community experiences of <strong className="text-slate-800 font-semibold">{MOTHER_ORG_INFO.name}</strong>, a Uganda-based grassroots initiative supporting vulnerable children and families.
          </p>
        </div>

        {/* Visual Lineage Pipeline */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {MOTHER_ORG_INFO.lineage.map((node, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl border transition-all flex flex-col justify-between relative ${
                idx === 3
                  ? 'bg-slate-900 text-white border-teal-500 shadow-xl'
                  : 'bg-white text-slate-800 border-slate-200 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    idx === 3 ? 'bg-teal-500 text-slate-950' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {node.role}
                  </span>
                  <span className="text-xs font-mono text-slate-400">0{idx + 1}</span>
                </div>

                <h3 className={`text-base font-bold font-outfit ${idx === 3 ? 'text-teal-300' : 'text-slate-900'}`}>
                  {node.title}
                </h3>

                <p className={`mt-2 text-xs leading-relaxed ${idx === 3 ? 'text-slate-300' : 'text-slate-600'}`}>
                  {node.desc}
                </p>
              </div>

              {idx < 3 && (
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-teal-600 font-semibold">
                  <span>Leads to</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
              {idx === 3 && (
                <div className="mt-4 pt-3 border-t border-slate-700 flex items-center gap-1.5 text-xs text-teal-400 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Global AI Venture</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Clear Institutional & Legal Distinction Callout */}
        <div className="mt-10 p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-teal-50 text-teal-700 border border-teal-100 shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm sm:text-base font-outfit">
                  Distinct Entity Governance
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                  While inspired by Malaika Children Initiative's grassroots advocacy, <strong>eMuN AI</strong> operates as a standalone, legally distinct health-technology company with independent technical governance, clinical partnerships, and global scalability.
                </p>
              </div>
            </div>
            
            <div className="shrink-0">
              <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 border border-slate-200">
                Community Heritage • Startup Agility
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
