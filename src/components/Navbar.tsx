import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Activity, ChevronRight, ShieldCheck } from 'lucide-react';
import { mascotImg } from '../assets/images';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenPartnerModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo, onOpenPartnerModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'App Experience', href: '#experience' },
    { label: 'Research', href: '#research' },
    { label: 'Recognition', href: '#recognition' },
    { label: 'Community', href: '#mother-org' },
    { label: 'Global Vision', href: '#global-vision' },
    { label: 'Partners', href: '#partners' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-xs border-b border-slate-200/80 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            id="brand-logo-link"
            className="flex items-center gap-3 group focus:outline-hidden"
          >
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-teal-50 border-2 border-teal-500/30 p-0.5 shadow-xs transition-transform group-hover:scale-105">
              <img
                src={mascotImg}
                alt="eMuN Doctor Mascot"
                className="w-full h-full object-cover object-top rounded-lg"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold tracking-tight text-slate-900 font-outfit">
                  eMuN <span className="text-teal-600">AI</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-teal-100 text-teal-800">
                  Health
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium hidden sm:inline-block">
                AI Health Companion
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="nav-partner-btn"
              onClick={onOpenPartnerModal}
              className="text-xs font-semibold text-slate-700 hover:text-teal-700 px-3.5 py-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Partner With Us
            </button>
            <button
              id="nav-try-emun-btn"
              onClick={onOpenDemo}
              className="inline-flex items-center gap-2 text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 px-4 py-2.5 rounded-xl shadow-xs shadow-teal-600/20 hover:shadow-md hover:shadow-teal-600/30 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Open eMuN App</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="nav-mobile-try-btn"
              onClick={onOpenDemo}
              className="sm:hidden text-xs font-bold text-white bg-teal-600 px-3 py-1.5 rounded-lg"
            >
              Try App
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2 pt-2 pb-3 border-b border-slate-100">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-700 hover:text-teal-600 p-2 rounded-md hover:bg-teal-50/50"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-600 text-white font-semibold text-sm shadow-xs"
            >
              <Sparkles className="w-4 h-4" />
              <span>Open eMuN Simulator</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPartnerModal();
              }}
              className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-800 font-semibold text-sm hover:bg-slate-50"
            >
              Partner With eMuN
            </button>
          </div>
          <div className="pt-2 flex items-center justify-center gap-1 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
            <span>AI Decision Support for Patients, Caregivers & Clinicians</span>
          </div>
        </div>
      )}
    </header>
  );
};
