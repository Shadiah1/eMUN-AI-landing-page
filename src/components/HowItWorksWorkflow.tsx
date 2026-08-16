import React, { useState } from 'react';
import { 
  User, 
  Smartphone, 
  Database, 
  Cpu, 
  LineChart, 
  Sparkles, 
  Users, 
  ArrowRight, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';

export const HowItWorksWorkflow: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number>(3); // Default to AI Engine

  const workflowNodes = [
    {
      id: 1,
      title: "Patient & Caregiver",
      subtitle: "Everyday Living",
      category: "Human Context",
      icon: User,
      color: "from-teal-500 to-emerald-600",
      bgColor: "bg-teal-50 border-teal-200 text-teal-700",
      description: "Patients living with sickle cell disease and their family caregivers go about school, work, and family life in their local environment.",
      dataStreams: ["Daily hydration intake", "Rest & sleep cycles", "Pain sensation / joint stiffness", "Medication schedule adherence"],
      privacyNote: "No invasive procedures — 100% consent-driven and user-owned."
    },
    {
      id: 2,
      title: "eMuN Mobile App",
      subtitle: "Multi-Modal Touchpoint",
      category: "Digital Interface",
      icon: Smartphone,
      color: "from-cyan-500 to-blue-600",
      bgColor: "bg-cyan-50 border-cyan-200 text-cyan-700",
      description: "A lightweight, battery-efficient mobile application optimized for Android & iOS with offline data caching for unstable connectivity in emerging markets.",
      dataStreams: ["1-tap emoji logs", "Voice note audio parser", "Gamified streak engine", "Ambient weather / temperature sync"],
      privacyNote: "Local SQLite on-device cache ensures full offline functionality."
    },
    {
      id: 3,
      title: "Daily PGHD Stream",
      subtitle: "Patient-Generated Health Data",
      category: "Data Layer",
      icon: Database,
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50 border-blue-200 text-blue-700",
      description: "Continuous longitudinal data points securely aggregated and anonymized, capturing trends across hydration, sleep, stress, and medication.",
      dataStreams: ["Longitudinal time-series arrays", "Biomarker variance index", "Environmental trigger matrices", "Wearable telemetry (future)"],
      privacyNote: "End-to-end encrypted in transit and at rest with strict access logs."
    },
    {
      id: 4,
      title: "eMuN AI Engine",
      subtitle: "Contextual Pattern Intelligence",
      category: "Machine Learning",
      icon: Cpu,
      color: "from-purple-500 to-violet-600",
      bgColor: "bg-purple-50 border-purple-200 text-purple-700",
      description: "Our core analytical engine models individual patient baselines, compares current physiological deviations, and evaluates multi-factorial risk probabilities.",
      dataStreams: ["Sickle cell crisis risk modeling", "Trigger correlation algorithms", "Personalized baseline profiling", "Conversational NLP with eMuN Doctor"],
      privacyNote: "Transparent, explainable decision-support heuristics with zero hallucinated clinical advice."
    },
    {
      id: 5,
      title: "Pattern & Risk Insights",
      subtitle: "Predictive Intelligence",
      category: "Actionable Signals",
      icon: LineChart,
      color: "from-amber-500 to-orange-600",
      bgColor: "bg-amber-50 border-amber-200 text-amber-700",
      description: "Converts raw numbers into intuitive risk indicators (e.g. cold-weather vulnerability, dehydration deficit, recovery fatigue index).",
      dataStreams: ["VOC early-warning indicators", "Weekly stability indices", "Sleep restoration score", "Hydration deficit alarms"],
      privacyNote: "Clear color-coded visual charts avoiding alarmist or stressful language."
    },
    {
      id: 6,
      title: "Personalized Recommendations",
      subtitle: "Empathetic Micro-Nudges",
      category: "Proactive Guidance",
      icon: Sparkles,
      color: "from-teal-500 to-cyan-600",
      bgColor: "bg-emerald-50 border-emerald-200 text-emerald-700",
      description: "eMuN Doctor mascot provides gentle, actionable guidance tailored to real-time circumstances — drink more water, dress warmly, rest, or notify a caregiver.",
      dataStreams: ["Targeted hydration reminders", "Thermal protection advice", "Medication dose reinforcement", "Rest & gentle stretching guides"],
      privacyNote: "Strict non-emergency boundary; prompts clinical contact if red flags appear."
    },
    {
      id: 7,
      title: "Collaborative Triad",
      subtitle: "Patient + Caregiver + Clinician",
      category: "Shared Decision-Making",
      icon: Users,
      color: "from-indigo-500 to-slate-800",
      bgColor: "bg-indigo-50 border-indigo-200 text-indigo-700",
      description: "All stakeholders share a single source of longitudinal truth. Doctors receive clinical visit summaries; caregivers receive peace of mind; patients stay empowered.",
      dataStreams: ["30-day clinical consultation PDF", "Caregiver daily wellness check-ins", "Longitudinal treatment response logs", "Medication refill planning"],
      privacyNote: "Compliant with patient-controlled sharing and healthcare privacy standards."
    }
  ];

  const selected = workflowNodes[activeNode - 1];

  return (
    <section id="how-it-works" className="py-20 bg-white border-y border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            <span>End-to-End System Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
            How eMuN Connects the Dots
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            A continuous loop transforming unstructured daily moments into structured, clinical-grade intelligence that helps everyone take proactive action.
          </p>
        </div>

        {/* Visual Workflow Pipeline Graphic */}
        <div className="mt-14 overflow-x-auto pb-4">
          <div className="min-w-[900px] flex items-center justify-between gap-2 p-4 bg-[#F8FAFC] rounded-3xl border border-slate-200 shadow-inner">
            {workflowNodes.map((node, index) => {
              const Icon = node.icon;
              const isActive = activeNode === node.id;

              return (
                <React.Fragment key={node.id}>
                  <button
                    onClick={() => setActiveNode(node.id)}
                    className={`flex-1 flex flex-col items-center text-center p-3.5 rounded-2xl transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white shadow-md border-2 border-teal-500 scale-105'
                        : 'bg-white/60 hover:bg-white border border-slate-200/80 hover:shadow-xs'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 shadow-xs ${
                      isActive ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Step 0{node.id}
                    </span>
                    <span className="text-xs font-bold text-slate-800 leading-tight mt-0.5">
                      {node.title}
                    </span>
                  </button>

                  {index < workflowNodes.length - 1 && (
                    <div className="text-slate-300 px-1">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Deep Dive on Selected Pipeline Node */}
        <div className="mt-8 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider">
                <span className="px-2.5 py-0.5 rounded-full bg-teal-950/80 border border-teal-500/30 text-teal-300">
                  Stage {selected.id} • {selected.category}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-outfit text-white flex items-center gap-3">
                {selected.title}
              </h3>
              
              <p className="text-slate-300 text-base leading-relaxed">
                {selected.description}
              </p>

              <div className="pt-3">
                <div className="text-xs font-bold text-teal-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Key Data Streams & Capabilities</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selected.dataStreams.map((stream, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                      <span>{stream}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Card: Governance & Safety Highlights */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Safety & Governance Protocol</span>
              </div>
              
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {selected.privacyNote}
              </p>

              <div className="p-3 rounded-xl bg-slate-950/50 border border-teal-500/20 text-xs text-teal-200 space-y-1">
                <div className="font-bold flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-teal-400" />
                  <span>Clinical Collaboration Principle</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  eMuN augments human decision-making and empowers patient self-efficacy — never replacing professional clinical diagnosis.
                </p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setActiveNode((prev) => (prev % workflowNodes.length) + 1)}
                  className="w-full text-center py-2.5 px-4 rounded-xl bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold text-xs transition-colors"
                >
                  Explore Next Architecture Stage →
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
