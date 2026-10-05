import React from 'react';
import { Logo } from './Logo';
import { Phone, Mail, MessageSquare, MapPin, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';
import { BRAND_DATA } from '../data/content';

interface FooterProps {
  onOpenPrivacyModal?: () => void;
  onOpenTermsModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacyModal, onOpenTermsModal }) => {
  const cleanWhatsApp = BRAND_DATA.contact.whatsapp.replace(/\D/g, '');
  const cleanPhone = BRAND_DATA.contact.phone.replace(/\s+/g, '');

  const services = [
    { label: 'Websites & Web Apps', href: '#services' },
    { label: 'Custom UI/UX Design', href: '#services' },
    { label: 'AI-Assisted Development', href: '#ai-development' },
    { label: 'Performance Architecture', href: '#services' },
    { label: 'Full-Stack Platforms', href: '#services' },
    { label: 'Maintenance & Support', href: '#contact' },
  ];

  const companyLinks = [
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="footer pt-6 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="container max-w-7xl mx-auto">
        {/* Rounded Island Bento Panel Matching Reference Design */}
        <div className="footer__panel relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] border border-white/10 shadow-2xl bg-gradient-to-br from-[#1a112c] via-[#150d24] to-[#10071c] p-8 sm:p-12 lg:p-14 text-white">
          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#4a2372]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#fdb52b]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Subtle Background Grid Overlay */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative z-10">
            {/* Top Multi-column Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-6">
              {/* Brand Column (Left) */}
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <Logo variant="white" size="md" />

                  {/* Sub-label in uppercase with wide letter spacing */}
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/50 mt-4">
                    WEB DEVELOPMENT &amp; DIGITAL EXPERIENCES
                  </p>

                  {/* High-impact Bold Headline */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 max-w-xs leading-snug tracking-tight">
                    Give your dreams a new form.
                  </h3>
                </div>

                {/* Social Icon Buttons (Outlined rounded-xl matching reference image) */}
                <div className="flex items-center gap-2.5 mt-8">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[#fdb52b] hover:bg-white/10 transition-all cursor-pointer"
                    aria-label="Aakar Digital on Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[#fdb52b] hover:bg-white/10 transition-all cursor-pointer"
                    aria-label="Aakar Digital on Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[#fdb52b] hover:bg-white/10 transition-all cursor-pointer"
                    aria-label="Aakar Digital on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-white hover:border-[#fdb52b] hover:bg-white/10 transition-all cursor-pointer"
                    aria-label="Aakar Digital on X / Twitter"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Navigation Columns (Right: Services, Company, Contact) */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-10">
                {/* 1. SERVICES */}
                <div>
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#fdb52b] mb-4">
                    SERVICES
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {services.map((svc) => (
                      <li key={svc.label}>
                        <a
                          href={svc.href}
                          className="text-white/70 hover:text-white transition-colors duration-200 inline-block"
                        >
                          {svc.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. COMPANY */}
                <div>
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#fdb52b] mb-4">
                    COMPANY
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {companyLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-white/70 hover:text-white transition-colors duration-200 inline-block"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. CONTACT */}
                <div>
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#fdb52b] mb-4">
                    CONTACT
                  </h3>
                  <ul className="space-y-3.5 text-sm">
                    <li>
                      <a
                        href={`tel:${cleanPhone || '+917008000000'}`}
                        className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group"
                      >
                        <Phone className="w-4 h-4 text-[#fdb52b] flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="break-all">{BRAND_DATA.contact.phone}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${BRAND_DATA.contact.email}`}
                        className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group"
                      >
                        <Mail className="w-4 h-4 text-[#fdb52b] flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="break-all">{BRAND_DATA.contact.email}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`https://wa.me/${cleanWhatsApp || '917008000000'}?text=${encodeURIComponent(
                          'Hello Aakar Digital, I would like to discuss a project.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group"
                      >
                        <MessageSquare className="w-4 h-4 text-[#fdb52b] flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </li>
                    <li className="flex items-start gap-3 text-white/70">
                      <MapPin className="w-4 h-4 text-[#fdb52b] flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">Kataka, Odisha · Serving clients worldwide</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Giant Faint Brand Watermark (Matching the reference layout) */}
            <p
              className="footer__giant select-none pointer-events-none text-center font-black tracking-tighter my-2 sm:my-4"
              aria-hidden="true"
            >
              aakardigital
            </p>

            {/* Bottom Bar: Copyright & Legal */}
            <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
              <p>© {new Date().getFullYear()} Aakar Digital. All rights reserved.</p>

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
                    Terms &amp; Conditions
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
