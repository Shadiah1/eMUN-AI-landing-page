import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Shield, Send } from 'lucide-react';
import { PARTNERSHIP_TRACKS } from '../data/content';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTrack?: string;
}

export const PartnerModal: React.FC<PartnerModalProps> = ({ isOpen, onClose, defaultTrack }) => {
  const [selectedRole, setSelectedRole] = useState<string>(defaultTrack || 'clinicians');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Auto close after 3 seconds or keep confirmation visible
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          id="close-partner-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-outfit">
              Partnership Inquiry Received!
            </h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
              Thank you for connecting with <strong>eMuN AI</strong>. A member of our clinical & technical leadership team will reach out to <strong>{email}</strong> shortly.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs hover:bg-teal-700 transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Collaborate With eMuN AI</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 font-outfit">
                Partner With eMuN
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Join clinicians, researchers, patients, tech innovators, and health investors building the future of chronic care.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  I represent:
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:border-teal-500 font-medium"
                >
                  <option value="patients_caregivers">Patient / Family Caregiver</option>
                  <option value="clinicians">Healthcare Professional (Doctor, Hematologist, Nurse)</option>
                  <option value="researchers_universities">Researcher / University Faculty</option>
                  <option value="hospitals">Hospital / Clinic Administration</option>
                  <option value="tech_partners">Technology / Wearables / Sensor Partner</option>
                  <option value="investors_health_orgs">Investor / Global Health Organization / Grantor</option>
                </select>
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Dr. Sarah Namubiru"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Work or Personal Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@institution.org"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Institution / Organization */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Institution, Hospital or Organization (Optional)
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g. Mulago Hospital / Makerere University"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-teal-500"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  How would you like to collaborate? *
                </label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your research interest, clinical pilot goals, or investment query..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-hidden focus:border-teal-500 resize-none"
                />
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <Shield className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Your information is held in strict confidence and will not be shared.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-teal-600/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Partnership Request</span>
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
