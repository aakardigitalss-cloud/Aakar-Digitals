import React from 'react';
import { Logo } from './Logo';
import { ArrowUp, Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { BRAND_DATA } from '../data/content';

interface FooterProps {
  onOpenPrivacyModal?: () => void;
  onOpenTermsModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacyModal, onOpenTermsModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cleanPhone = BRAND_DATA.contact.phone.replace(/\D/g, '');
  const cleanWhatsApp = BRAND_DATA.contact.whatsapp.replace(/\D/g, '');

  return (
    <footer className="footer bg-[#160a27] text-white pt-16 pb-12 relative overflow-hidden border-t border-white/10">
      <div className="container relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Cultural Roots */}
          <div className="md:col-span-5 space-y-4">
            <Logo variant="white" size="md" />

            <p className="text-base font-bold text-white max-w-sm">
              Give Your Dreams a New Form.
            </p>

            <div className="pt-2">
              <span className="text-[11px] font-mono font-bold text-[#fdb52b] uppercase tracking-[0.2em] block">
                Brand Origin
              </span>
              <p className="font-extrabold uppercase text-lg text-white leading-tight mt-1" style={{ letterSpacing: '-0.02em' }}>
                Jagannath-inspired. <br />
                Odisha-rooted. <br />
                Digitally built.
              </p>
              <p className="text-xs text-white/70 mt-2 max-w-sm leading-relaxed">
                Born in Odisha, creating professional digital solutions for businesses worldwide.
              </p>
            </div>

            {/* Quick Contact Chips */}
            <div className="pt-3 flex flex-wrap items-center gap-2">
              <a
                href={`https://wa.me/${cleanWhatsApp || '917008000000'}?text=${encodeURIComponent(
                  'Hello Aakar Digital'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#25d366]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${BRAND_DATA.contact.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#fdb52b]" />
                <span>{BRAND_DATA.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#fdb52b]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-medium text-white/80">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Aakar Digital
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">
                  Work & Portfolio
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing & Packages
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  10-Step Process
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Capabilities */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#fdb52b]">
              Capabilities & Headquarters
            </h4>
            <ul className="space-y-1.5 text-xs text-white/80">
              <li>• Website Design (UI/UX)</li>
              <li>• Custom Web Application Development</li>
              <li>• AI-Assisted Accelerated Prototyping</li>
              <li>• Core Web Vitals & Speed Optimization</li>
              <li>• Website Redesign & Modernization</li>
              <li>• Production DevOps & Ongoing Care</li>
            </ul>

            <div className="pt-4 border-t border-white/10 text-xs text-white/70 space-y-1">
              <p className="font-semibold text-white">Aakar Digital Studio</p>
              <p>{BRAND_DATA.location}</p>
              <p className="font-mono text-white/60">{BRAND_DATA.contact.businessHours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div>
            <span>© 2026 Aakar Digital. All rights reserved.</span>
            <span className="mx-2">·</span>
            <span>Kataka, Odisha, India</span>
          </div>

          <div className="flex items-center gap-6">
            {onOpenPrivacyModal && (
              <button
                onClick={onOpenPrivacyModal}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
            )}
            {onOpenTermsModal && (
              <button
                onClick={onOpenTermsModal}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
            )}
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
