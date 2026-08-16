import React from 'react';
import { Sparkles, Handshake, HeartPulse, ArrowRight } from 'lucide-react';
import { mascotImg } from '../assets/images';

interface FinalCTAProps {
  onOpenDemo: () => void;
  onOpenPartnerModal: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenDemo, onOpenPartnerModal }) => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#F6F7FB] to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-[40px] bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950 text-white p-8 sm:p-14 lg:p-16 shadow-2xl border border-teal-500/20 overflow-hidden">
          
          {/* Background Ambient Circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-teal-300 text-xs font-semibold">
                <HeartPulse className="w-4 h-4 text-teal-400" />
                <span>The Continuous Care Revolution</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-outfit text-white leading-tight">
                "Health has a story. <br className="hidden sm:inline" />
                <span className="text-teal-400">eMuN helps you understand it."</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed mx-auto lg:mx-0">
                Join our mission to transform chronic disease care from fearful isolation into empowered everyday health awareness.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  id="final-cta-try-btn"
                  onClick={onOpenDemo}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-base shadow-lg shadow-teal-500/20 cursor-pointer transition-all hover:scale-[1.02]"
                >
                  <Sparkles className="w-5 h-5 text-slate-950" />
                  <span>Try eMuN</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="final-cta-partner-btn"
                  onClick={onOpenPartnerModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-base transition-all cursor-pointer"
                >
                  <Handshake className="w-5 h-5 text-teal-300" />
                  <span>Partner With Us</span>
                </button>
              </div>
            </div>

            {/* Right Column: Mascot Avatar Frame */}
            <div className="lg:col-span-4 flex items-center justify-center">
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-teal-500/20 via-cyan-400/20 to-amber-300/20 p-3 shadow-inner flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-slate-900 border-2 border-teal-400/40 p-2 overflow-hidden flex items-center justify-center shadow-lg">
                  <img
                    src={mascotImg}
                    alt="eMuN Doctor AI"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
