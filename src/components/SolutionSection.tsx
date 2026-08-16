import React, { useState } from 'react';
import { 
  Sparkles, 
  BrainCircuit, 
  TrendingUp, 
  HeartHandshake, 
  Activity, 
  Mic, 
  Smile, 
  Camera, 
  MessageSquare, 
  Touchpad,
  ArrowRight,
  Check
} from 'lucide-react';
import { CORE_JOURNEY_STEPS } from '../data/content';

export const SolutionSection: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<number>(0);

  const inputModalities = [
    {
      title: "1-Tap Quick Logs",
      desc: "Fast counter taps for water glasses, doses, and resting state.",
      icon: Touchpad,
      accent: "text-teal-600 bg-teal-50 border-teal-200"
    },
    {
      title: "Emoji Scale & Mood",
      desc: "Expressive pain intensity and daily emotional resonance without clinical jargon.",
      icon: Smile,
      accent: "text-amber-600 bg-amber-50 border-amber-200"
    },
    {
      title: "Voice Notes & Audio",
      desc: "Speak naturally in English or local dialects; AI parses symptoms effortlessly.",
      icon: Mic,
      accent: "text-blue-600 bg-blue-50 border-blue-200"
    },
    {
      title: "Photo & Meal Capture",
      desc: "Snap hydration bottles, medication blister packs, or symptom skin checks.",
      icon: Camera,
      accent: "text-emerald-600 bg-emerald-50 border-emerald-200"
    },
    {
      title: "eMuN Doctor Chat",
      desc: "Empathetic conversational AI dialog with our friendly sheep doctor mascot.",
      icon: MessageSquare,
      accent: "text-purple-600 bg-purple-50 border-purple-200"
    }
  ];

  const current = CORE_JOURNEY_STEPS[selectedStep];

  return (
    <section id="solution" className="py-20 bg-[#F6F7FB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The eMuN Journey</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
            Track → Understand → Predict → Recommend → Act
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Healthcare should feel like a caring conversation, not a tedious administrative chore. eMuN transforms complex chronic management into an enjoyable, 5-stage continuous health journey.
          </p>
        </div>

        {/* 5-Step Journey Navigation Bar */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
          {CORE_JOURNEY_STEPS.map((step, idx) => {
            const isSelected = selectedStep === idx;
            return (
              <button
                key={step.id}
                id={`journey-step-${step.id}-btn`}
                onClick={() => setSelectedStep(idx)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-2 p-3 rounded-xl transition-all cursor-pointer text-center sm:text-left ${
                  isSelected
                    ? 'bg-teal-600 text-white font-bold shadow-xs'
                    : 'bg-transparent hover:bg-slate-100 text-slate-700 font-medium'
                }`}
              >
                <span className={`text-xs font-mono px-2 py-0.5 rounded-md ${
                  isSelected ? 'bg-teal-800 text-teal-100' : 'bg-slate-200 text-slate-600'
                }`}>
                  {step.stepNumber}
                </span>
                <span className="text-sm font-semibold">{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Showcase Card */}
        <div className="mt-8 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${current.badgeColor}`}>
                  Stage {current.stepNumber} of 05
                </span>
                <span className="text-xs font-medium text-slate-500">{current.metric}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit">
                {current.title}: <span className="text-teal-600">{current.subtitle}</span>
              </h3>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {current.description}
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                {selectedStep === 0 && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-50 text-teal-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Emoji Sliders
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-50 text-cyan-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Water Counter
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Voice Symptoms
                    </span>
                  </>
                )}
                {selectedStep === 1 && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Weather & Temperature Correlator
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Personalized Baseline Curve
                    </span>
                  </>
                )}
                {selectedStep === 2 && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Vaso-Occlusive Risk Scoring
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Dehydration Warnings
                    </span>
                  </>
                )}
                {selectedStep === 3 && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Tailored Fluid Goals
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-teal-50 text-teal-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Weather Cold-Snap Layering Tips
                    </span>
                  </>
                )}
                {selectedStep === 4 && (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> 30-Day Clinic Summary PDF
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5" /> Clinician Consultation Aid
                    </span>
                  </>
                )}
              </div>

              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => setSelectedStep((prev) => (prev + 1) % CORE_JOURNEY_STEPS.length)}
                  className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 hover:text-teal-900 bg-teal-50 hover:bg-teal-100 px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  <span>Next Step: {CORE_JOURNEY_STEPS[(selectedStep + 1) % CORE_JOURNEY_STEPS.length].title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Interactive Mock Card */}
            <div className="lg:col-span-5 bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 flex items-center justify-between">
                <span>eMuN Engine Preview</span>
                <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Live Flow
                </span>
              </div>

              {selectedStep === 0 && (
                <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
                  <div className="text-xs font-semibold text-slate-800">Quick Daily Water Tracker</div>
                  <div className="flex items-center justify-between bg-cyan-50/70 p-3 rounded-lg border border-cyan-100">
                    <div className="text-sm font-bold text-cyan-900">8 / 10 Glasses (2.0L)</div>
                    <button className="px-3 py-1 bg-teal-600 text-white text-xs font-bold rounded-md hover:bg-teal-700">
                      + 1 Glass
                    </button>
                  </div>
                  <div className="text-xs text-slate-500">1 tap logs volume and updates hydration curve instantly.</div>
                </div>
              )}

              {selectedStep === 1 && (
                <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
                  <div className="text-xs font-semibold text-slate-800">Contextual Baseline Matching</div>
                  <div className="p-3 rounded-lg bg-blue-50 border border-blue-100 text-xs text-blue-900 space-y-1.5">
                    <div className="flex justify-between font-bold">
                      <span>Ambient Temperature</span>
                      <span>21°C (Drops to 16°C tonight)</span>
                    </div>
                    <div className="flex justify-between font-medium text-slate-600">
                      <span>Historical Sensitivity</span>
                      <span className="text-amber-700 font-semibold">High risk at &lt; 18°C</span>
                    </div>
                  </div>
                </div>
              )}

              {selectedStep === 2 && (
                <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
                  <div className="text-xs font-semibold text-slate-800">Predictive Risk Forecast</div>
                  <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm">Vaso-Occlusion Risk Index</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-800 font-extrabold text-xs">Moderate</span>
                    </div>
                    <div className="mt-2 text-xs text-amber-800 leading-snug">
                      Fluid intake was 400ml below baseline today combined with evening temperature dip.
                    </div>
                  </div>
                </div>
              )}

              {selectedStep === 3 && (
                <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
                  <div className="text-xs font-semibold text-slate-800">eMuN Doctor Advice</div>
                  <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs space-y-2">
                    <p className="font-semibold text-emerald-900">"Drink 2 warm cups of water before bedtime and wear warm socks tonight to keep extremities cozy!"</p>
                    <div className="flex items-center gap-2 pt-1 border-t border-emerald-200/60 text-[11px] text-emerald-700">
                      <span>✓ Easy to execute</span>
                      <span>•</span>
                      <span>Non-medical lifestyle nudge</span>
                    </div>
                  </div>
                </div>
              )}

              {selectedStep === 4 && (
                <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-100 shadow-xs">
                  <div className="text-xs font-semibold text-slate-800">Clinic Visit Structured Summary</div>
                  <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-100 text-xs space-y-1.5 text-indigo-950">
                    <div className="flex justify-between font-bold">
                      <span>30-Day Medication Adherence</span>
                      <span className="text-emerald-700">96%</span>
                    </div>
                    <div className="flex justify-between font-medium text-slate-600">
                      <span>Reported Mild Pain Episodes</span>
                      <span className="font-bold text-slate-800">2 (Resolved with hydration/rest)</span>
                    </div>
                    <div className="text-[11px] text-indigo-700 font-medium pt-1">
                      Ready to present to Dr. at Mulago Clinic
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>

        {/* Frictionless Modality Highlights (Taps, Emojis, Voice, Photos, AI Chat) */}
        <div className="mt-14">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-slate-900 font-outfit">
              Designed for Real People — Zero Form Fatigue
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Users interact naturally across multiple channels suited to all ages and literacy levels.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {inputModalities.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-teal-400 hover:shadow-xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border mb-3 ${item.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-4 pt-2 border-t border-slate-100 text-[11px] font-semibold text-teal-700">
                    Fast & Accessible
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
