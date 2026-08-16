import React from 'react';
import { 
  Heart, 
  Stethoscope, 
  GraduationCap, 
  Building, 
  Cpu, 
  Globe, 
  ArrowRight, 
  Handshake,
  Check
} from 'lucide-react';
import { PARTNERSHIP_TRACKS } from '../data/content';

interface PartnershipSectionProps {
  onSelectTrack: (trackId: string) => void;
}

export const PartnershipSection: React.FC<PartnershipSectionProps> = ({ onSelectTrack }) => {
  const iconMap: Record<string, React.ReactNode> = {
    Heart: <Heart className="w-5 h-5 text-rose-600" />,
    Stethoscope: <Stethoscope className="w-5 h-5 text-teal-600" />,
    GraduationCap: <GraduationCap className="w-5 h-5 text-indigo-600" />,
    Building: <Building className="w-5 h-5 text-blue-600" />,
    Cpu: <Cpu className="w-5 h-5 text-purple-600" />,
    Globe: <Globe className="w-5 h-5 text-emerald-600" />,
  };

  return (
    <section id="partners" className="py-20 bg-white border-b border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-xs font-semibold">
            <Handshake className="w-3.5 h-3.5 text-teal-600" />
            <span>Collaborative Ecosystem</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-outfit tracking-tight">
            Build the Future of Chronic Health With Us
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Whether you are a patient living with sickle cell, a practicing clinician, an academic researcher, or a global health investor — there is a dedicated pathway for you.
          </p>
        </div>

        {/* 6 Partner Tracks Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PARTNERSHIP_TRACKS.map((track) => (
            <div
              key={track.id}
              className="p-6 rounded-3xl bg-[#F8FAFC] border border-slate-200/90 hover:border-teal-400 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-white shadow-xs border border-slate-100 group-hover:scale-105 transition-transform">
                    {iconMap[track.icon] || <Heart className="w-5 h-5 text-teal-600" />}
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-200/70 text-slate-700">
                    {track.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-900 transition-colors">
                  {track.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {track.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60">
                <button
                  id={`partner-track-${track.id}-btn`}
                  onClick={() => onSelectTrack(track.id)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white hover:bg-teal-600 text-slate-700 hover:text-white border border-slate-200 hover:border-teal-600 font-bold text-xs shadow-2xs transition-all cursor-pointer"
                >
                  <span>{track.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Global CTA Trigger Button */}
        <div className="mt-12 text-center">
          <button
            id="partner-with-emun-main-btn"
            onClick={() => onSelectTrack('clinicians')}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-base shadow-md shadow-teal-600/25 cursor-pointer hover:shadow-lg transition-all"
          >
            <Handshake className="w-5 h-5" />
            <span>Partner With eMuN</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
