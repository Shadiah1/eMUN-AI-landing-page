import React from 'react';
import { Sparkles, Mail, MapPin, Globe, Shield, Heart } from 'lucide-react';
import { mascotImg } from '../assets/images';

interface FooterProps {
  onOpenDemo: () => void;
  onOpenPartnerModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDemo, onOpenPartnerModal }) => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-teal-50 border border-teal-500/40 p-0.5 shadow-xs">
                <img
                  src={mascotImg}
                  alt="eMuN Doctor"
                  className="w-full h-full object-cover object-top rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white font-outfit">
                  eMuN <span className="text-teal-400">AI</span>
                </span>
                <span className="text-[11px] text-teal-400 font-medium">
                  Your AI Health Companion
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              An AI-powered health companion turning everyday health data into personalized insights and meaningful action for sickle cell disease and chronic care management.
            </p>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span>Kampala, Uganda</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-teal-400" />
                <span>Global Health-Tech</span>
              </div>
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400">Platform</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#experience" className="hover:text-white transition-colors">App Simulator</a></li>
              <li><button onClick={onOpenDemo} className="hover:text-teal-300 text-left transition-colors cursor-pointer">AI Doctor Mascot</button></li>
              <li><a href="#solution" className="hover:text-white transition-colors">The 5-Stage Journey</a></li>
            </ul>
          </div>

          {/* Column 3: Science & Evidence */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400">Research & Ethics</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#research" className="hover:text-white transition-colors">Mulago Clinic Pilot (90 Pts)</a></li>
              <li><a href="#research" className="hover:text-white transition-colors">Makerere Incubation (MIIC)</a></li>
              <li><a href="#research" className="hover:text-white transition-colors">GGNET Research Abstracts</a></li>
              <li><a href="#recognition" className="hover:text-white transition-colors">Afriinnovate Award ($2.5k)</a></li>
            </ul>
          </div>

          {/* Column 4: Community & Partnerships */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400">Ecosystem</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#mother-org" className="hover:text-white transition-colors">Malaika Children Initiative</a></li>
              <li><a href="#global-vision" className="hover:text-white transition-colors">Global Vision</a></li>
              <li><button onClick={onOpenPartnerModal} className="text-teal-400 font-bold hover:underline cursor-pointer">Partner With eMuN</button></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Clinical Inquiries</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Mission Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <span>© {new Date().getFullYear()} eMuN AI Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2">
            <span>Built with empathy for the global chronic care community</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          </div>
        </div>

      </div>
    </footer>
  );
};
