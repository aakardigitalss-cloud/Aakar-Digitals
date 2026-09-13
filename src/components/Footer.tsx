import React from 'react';
import { Logo } from './Logo';
import { BRAND_DATA } from '../data/content';
import { Mail, Phone, MessageSquare, MapPin, Clock, ArrowUp, Heart } from 'lucide-react';

interface FooterProps {
  onOpenPrivacyModal?: () => void;
  onOpenTermsModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacyModal, onOpenTermsModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-zinc-400 pt-16 pb-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-zinc-800">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="white" size="md" />

            <p className="text-sm text-zinc-300 font-medium">
              “{BRAND_DATA.tagline}”
            </p>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              An independent web development agency focused on bespoke design, reliable engineering,
              and AI-assisted productivity. Based in Kataka, Odisha, serving clients worldwide.
            </p>

            <div className="pt-2 text-xs text-zinc-400 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF5A1F]" />
              <span>{BRAND_DATA.location}</span>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Transparent Pricing
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  10-Step Process
                </a>
              </li>
              <li>
                <a href="#work" className="hover:text-white transition-colors">
                  Our Work & Demos
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Website Design & UI/UX
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Custom Web Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Business Integrations & Tools
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Performance & SEO Foundations
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Post-Launch Maintenance & Support
                </a>
              </li>
              <li>
                <a href="#ai-development" className="hover:text-white transition-colors">
                  AI-Assisted Development
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h4>
            <div className="space-y-2.5 text-xs">
              <a
                href={`mailto:${BRAND_DATA.contact.email}`}
                className="flex items-center gap-2 text-zinc-300 hover:text-[#FF5A1F] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FF5A1F]" />
                <span>{BRAND_DATA.contact.email}</span>
              </a>

              <a
                href="https://wa.me/917008000000?text=Hello%20Aakar%20Digital,%20I%20would%20like%20to%20inquire%20about%20a%20website."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-300 hover:text-emerald-400 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>{BRAND_DATA.contact.whatsapp}</span>
              </a>

              <div className="flex items-start gap-2 pt-2 text-zinc-400">
                <Clock className="w-4 h-4 text-zinc-500 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-white block font-medium">Business Hours</span>
                  <span>{BRAND_DATA.contact.businessHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright and Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} Aakar Digital. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Built with care in Kataka, Odisha, India.</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onOpenPrivacyModal}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenTermsModal}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>

            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-[#FF5A1F] text-zinc-300 hover:text-white transition-all flex items-center justify-center cursor-pointer ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
