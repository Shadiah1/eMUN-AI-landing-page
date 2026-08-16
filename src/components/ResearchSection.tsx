import React from 'react';
import { 
  GraduationCap, 
  FlaskConical, 
  Users, 
  Calendar, 
  FileCheck, 
  Building2, 
  Share2, 
  Layers, 
  ShieldAlert,
  Award,
  CheckCircle2
} from 'lucide-react';
import { RESEARCH_MILESTONES } from '../data/content';

export const ResearchSection: React.FC = () => {
  return (
    <section id="research" className="py-20 bg-[#F6F7FB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Grounded in Evidence & Community Fieldwork</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
            Research-Led Development
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            eMuN is not an abstract concept. Our algorithms and interfaces are informed by 12 months of structured pilot research at Mulago Sickle Cell Clinic, rigorous university incubation, and scientific peer review.
          </p>
        </div>

        {/* 4 Key Pillars Metrics Bar */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-teal-600 mb-2">
              <Users className="w-5 h-5" />
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-teal-50">Mulago Clinic</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-outfit">90 Participants</div>
            <div className="text-xs text-slate-500 mt-1">Patients & caregivers actively engaged in pilot feedback</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-cyan-600 mb-2">
              <Calendar className="w-5 h-5" />
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-cyan-50">12 Months</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-outfit">Nov '23 – Nov '24</div>
            <div className="text-xs text-slate-500 mt-1">Structured pilot and participatory research period</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-indigo-600 mb-2">
              <Building2 className="w-5 h-5" />
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-50">MIIC Incubator</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-outfit">Makerere University</div>
            <div className="text-xs text-slate-500 mt-1">Incubation, mentorship & technical architecture review</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-purple-600 mb-2">
              <Share2 className="w-5 h-5" />
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-purple-50">Academic Papers</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-outfit">GGNET Network</div>
            <div className="text-xs text-slate-500 mt-1">Scientific abstracts & poster presentations</div>
          </div>
        </div>

        {/* Chronological Research Roadmap */}
        <div className="mt-14 space-y-6">
          {RESEARCH_MILESTONES.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 hover:border-teal-300 hover:shadow-md transition-all duration-300 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Meta Tag */}
                <div className="lg:col-span-4 space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold font-mono">
                    {item.period}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-900 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-teal-600" />
                    <span>{item.partner}</span>
                  </div>
                </div>

                {/* Right Description & Highlights */}
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {item.highlights.map((hl, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Scientific Integrity Statement */}
        <div className="mt-10 p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3.5 text-xs text-slate-600">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-slate-900">Commitment to Scientific Integrity:</span>
            <p className="leading-relaxed">
              eMuN does not publish fabricated medical statistics or claim unverified clinical outcomes. All algorithms are in active iterative development alongside researchers, clinicians, and sickle cell patient communities.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
