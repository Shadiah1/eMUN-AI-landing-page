import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-300 py-6 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start gap-3 p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-white uppercase tracking-wider text-[11px] block">
              Medical & Regulatory Advisory Notice
            </span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              <strong>eMuN AI</strong> is an AI-assisted health management, lifestyle tracking, and decision-support tool created to work alongside patients, caregivers, and licensed healthcare professionals. eMuN does not provide medical diagnoses, write medical prescriptions, or deliver emergency care. If experiencing an acute vaso-occlusive pain crisis, severe fever, or medical emergency, please contact your doctor or local emergency hospital immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
