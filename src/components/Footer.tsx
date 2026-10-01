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
      {/* Subtle Aakar watermark mark in bottom right (as seen in reference design) */}
      <div className="absolute right-0 bottom-0 w-80 h-80 opacity-[0.03] pointer-events-none -mr-16 -mb-16">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <polygon points="16,82 48,18 36,18 8,82" />
          <polygon points="48,18 84,82 68,82 40,32" />
          <polygon points="28,60 64,60 58,72 22,72" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Grid (matches reference design) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-200/80">
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-4">
            <Logo variant="dark" size="md" />

            <p className="text-sm text-zinc-600 font-medium max-w-sm">
              Give Your Dreams a New Form.
            </p>

            {/* Social Icons (matches reference design) */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-zinc-300 hover:border-[#FF5A1F] hover:text-[#FF5A1F] bg-white flex items-center justify-center text-zinc-700 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-zinc-300 hover:border-[#FF5A1F] hover:text-[#FF5A1F] bg-white flex items-center justify-center text-zinc-700 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-zinc-300 hover:border-[#FF5A1F] hover:text-[#FF5A1F] bg-white flex items-center justify-center text-zinc-700 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917008000000?text=Hello%20Aakar%20Digital"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-zinc-300 hover:border-emerald-500 hover:text-emerald-600 bg-white flex items-center justify-center text-zinc-700 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-[#111111]">Quick Links</h4>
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
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#FF5A1F] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FF5A1F] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services Col */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-[#111111]">Our Services</h4>
            <ul className="space-y-2 text-xs font-medium text-zinc-600">
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  Website Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  Web Applications
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  E-commerce Solutions
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  SEO & Performance
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF5A1F] transition-colors">
                  Ongoing Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar (matches reference design) */}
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
              className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-400 bg-white flex items-center justify-center text-zinc-700 ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
