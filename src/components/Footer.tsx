import React from 'react';
import { Logo } from './Logo';
import { ArrowUp, Instagram, Linkedin, Youtube, MessageSquare } from 'lucide-react';

interface FooterProps {
  onOpenPrivacyModal?: () => void;
  onOpenTermsModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacyModal, onOpenTermsModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF9F6] text-[#111111] pt-16 pb-12 border-t border-zinc-200/80 relative overflow-hidden">
      {/* Subtle Aakar watermark mark in bottom right */}
      <div className="absolute right-0 bottom-0 w-80 h-80 opacity-[0.03] pointer-events-none -mr-16 -mb-16">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <polygon points="16,82 48,18 36,18 8,82" />
          <polygon points="48,18 84,82 68,82 40,32" />
          <polygon points="28,60 64,60 58,72 22,72" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-200/80">
          {/* Brand & Cultural Origin Statement (Section 23) */}
          <div className="md:col-span-6 space-y-4">
            <Logo variant="dark" size="md" />

            <p className="text-base text-zinc-900 font-bold max-w-sm">
              Give Your Dreams a New Form.
            </p>

            {/* Cultural Identity in Footer */}
            <div className="pt-1">
              <span className="text-xs font-mono font-bold text-[#FF5A1F] uppercase tracking-[0.2em] block">
                Brand Origin
              </span>
              <p className="font-serif italic text-lg sm:text-xl text-zinc-900 leading-snug mt-1 font-normal">
                Jagannath-inspired. <br />
                Odisha-rooted. <br />
                Digitally built.
              </p>
              <p className="text-xs text-zinc-500 mt-1.5 max-w-sm leading-relaxed font-sans">
                Born in Odisha, creating professional digital solutions for businesses worldwide.
              </p>
            </div>

            {/* Contact channels */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://wa.me/917008000000?text=Hello%20Aakar%20Digital"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-zinc-300 hover:border-emerald-500 hover:text-emerald-600 bg-white text-xs font-semibold text-zinc-700 transition-colors"
                aria-label="WhatsApp Direct"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </div>

          {/* Navigation Column - Fixed Issue 15: H3 instead of H4 to maintain proper heading hierarchy */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#111111]">Navigation</h3>
            <ul className="space-y-2 text-xs font-medium text-zinc-600">
              <li>
                <a href="#home" className="hover:text-[#FF5A1F] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FF5A1F] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-[#FF5A1F] transition-colors">
                  Work & Portfolio
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#FF5A1F] transition-colors">
                  Pricing & Packages
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FF5A1F] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column (Section 8 5-service structure) - Fixed Issue 15: H3 instead of H4 */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#111111]">Our Services</h3>
            <ul className="space-y-2 text-xs font-medium text-zinc-600">
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  01. Website Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  02. Website Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  03. Business Functionality
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  04. Website Optimization
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  05. Website Maintenance
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>
            <span>© {new Date().getFullYear()} Aakar Digital. All rights reserved.</span>
            <span className="mx-2">•</span>
            <span>Kataka, Odisha, India</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onOpenPrivacyModal}
              className="hover:text-zinc-900 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-zinc-300">|</span>
            <button
              onClick={onOpenTermsModal}
              className="hover:text-zinc-900 transition-colors cursor-pointer"
            >
              Terms of Service
            </button>

            <button
              onClick={scrollToTop}
              className="w-11 h-11 rounded-full border border-zinc-200 hover:border-zinc-400 bg-white flex items-center justify-center text-zinc-700 ml-2 cursor-pointer transition-colors"
              title="Back to Top"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
