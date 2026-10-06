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
    { label: 'Website Design', href: '#services' },
    { label: 'Website Development', href: '#services' },
    { label: 'Business Functionality', href: '#services' },
    { label: 'Website Optimization', href: '#services' },
    { label: 'Website Maintenance', href: '#contact' },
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
    <footer className="footer pt-4 pb-12 px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
      <div className="container max-w-7xl mx-auto">
        {/* Rounded Island Bento Panel Matching Aakar Digital Deep Charcoal Theme */}
        <div className="footer__panel relative overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] border border-white/10 border-t-[#FF5A1F]/30 shadow-2xl bg-gradient-to-br from-[#161616] via-[#111111] to-[#0c0c0c] p-8 sm:p-12 lg:p-14 text-[#FAF9F6]">
          {/* Subtle Ambient Glows - Warm Ivory & Aakar Orange */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#FAF9F6]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Subtle Background Grid Overlay */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(250, 249, 246, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(250, 249, 246, 0.08) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative z-10">
            {/* Top Multi-column Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-4 sm:pb-6">
              {/* Brand Column (Left) */}
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  {/* 1. Official Aakar Digital Logo (Ivory & Orange variant for dark background) */}
                  <div className="inline-flex items-center bg-transparent transition-transform hover:scale-105">
                    <img
                      src="/Ivory and Orange AAKAR Digital Logo.png"
                      alt="Aakar Digital"
                      className="h-16 sm:h-[68px] lg:h-[72px] w-auto object-contain block"
                      loading="lazy"
                    />
                  </div>

                  {/* Sub-label in uppercase with wide letter spacing */}
                  <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/50 mt-4 sm:mt-5 font-mono">
                    WEB DEVELOPMENT &amp; DIGITAL EXPERIENCES
                  </p>

                  {/* High-impact Bold Headline */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#FAF9F6] mt-3.5 max-w-xs leading-snug tracking-tight">
                    Give your dreams a new form.
                  </h3>
                </div>

                {/* 6. Social Icon Buttons (Glass button style with enhanced visibility and contrast) */}
                <div className="flex items-center gap-2.5 sm:gap-3 mt-6 sm:mt-8">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white hover:border-[#FF5A1F] hover:scale-105 transition-all cursor-pointer backdrop-blur-md shadow-sm"
                    aria-label="Aakar Digital on Instagram"
                  >
                    <Instagram className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white hover:border-[#FF5A1F] hover:scale-105 transition-all cursor-pointer backdrop-blur-md shadow-sm"
                    aria-label="Aakar Digital on Facebook"
                  >
                    <Facebook className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white hover:border-[#FF5A1F] hover:scale-105 transition-all cursor-pointer backdrop-blur-md shadow-sm"
                    aria-label="Aakar Digital on LinkedIn"
                  >
                    <Linkedin className="w-4.5 h-4.5" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white hover:border-[#FF5A1F] hover:scale-105 transition-all cursor-pointer backdrop-blur-md shadow-sm"
                    aria-label="Aakar Digital on X / Twitter"
                  >
                    <Twitter className="w-4.5 h-4.5" />
                  </a>
                </div>
              </div>

              {/* Navigation Columns (Right: Services, Company, Contact) */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-10">
                {/* 1. SERVICES */}
                <div>
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A1F] mb-4">
                    SERVICES
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {services.map((svc) => (
                      <li key={svc.label}>
                        <a
                          href={svc.href}
                          className="text-white/70 hover:text-[#FAF9F6] transition-colors duration-200 inline-block"
                        >
                          {svc.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. COMPANY */}
                <div>
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A1F] mb-4">
                    COMPANY
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {companyLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-white/70 hover:text-[#FAF9F6] transition-colors duration-200 inline-block"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. CONTACT */}
                <div>
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-[#FF5A1F] mb-4">
                    CONTACT
                  </h3>
                  <ul className="space-y-3.5 text-sm">
                    <li>
                      <a
                        href={`tel:${cleanPhone || '+917008000000'}`}
                        className="flex items-center gap-3 text-white/80 hover:text-[#FAF9F6] transition-colors group"
                      >
                        <Phone className="w-4 h-4 text-[#FF5A1F] flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <span className="break-all">{BRAND_DATA.contact.phone}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${BRAND_DATA.contact.email}`}
                        className="flex items-center gap-3 text-white/80 hover:text-[#FAF9F6] transition-colors group"
                      >
                        <Mail className="w-4 h-4 text-[#FF5A1F] flex-shrink-0 group-hover:scale-110 transition-transform" />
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
                        className="flex items-center gap-3 text-white/80 hover:text-[#FAF9F6] transition-colors group"
                      >
                        <MessageSquare className="w-4 h-4 text-[#FF5A1F] flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </li>
                    <li className="flex items-start gap-3 text-white/70">
                      <MapPin className="w-4 h-4 text-[#FF5A1F] flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">Cuttack, Odisha · Serving clients worldwide</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2 & 8. Giant Atmospheric Wordmark - Brought upward with enhanced subtle contrast */}
            <div className="relative overflow-hidden w-full text-center mt-2 sm:mt-3 mb-1 sm:mb-2">
              <p
                className="footer__giant select-none pointer-events-none text-center font-black tracking-tight sm:tracking-tighter transition-opacity duration-300"
                style={{
                  background: 'linear-gradient(180deg, rgba(250, 249, 246, 0.28) 0%, rgba(250, 249, 246, 0.08) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                  lineHeight: '0.85',
                  margin: '0',
                }}
                aria-hidden="true"
              >
                aakardigital
              </p>
            </div>

            {/* Bottom Bar: Copyright & Legal */}
            <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
              <p>© {new Date().getFullYear()} Aakar Digital. All rights reserved.</p>

              <div className="flex items-center gap-6">
                {onOpenPrivacyModal && (
                  <button
                    onClick={onOpenPrivacyModal}
                    className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                )}
                {onOpenTermsModal && (
                  <button
                    onClick={onOpenTermsModal}
                    className="hover:text-[#FAF9F6] transition-colors cursor-pointer"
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
