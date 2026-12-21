import React, { useState, useEffect } from 'react';
import { Phone, ArrowRight, Menu, X, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_DATA } from '../data/content';
import { TabPillGlide, useMagneticMotion } from './ui/MotionPrimitives';

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const ctaMagnetic = useMagneticMotion(8, 1.45);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'services', 'pricing', 'process', 'why-us', 'work', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Pricing', href: '#pricing', id: 'pricing' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cleanPhone = BRAND_DATA.contact.phone.replace(/\D/g, '');

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="container">
          <div className="nav__inner">
            {/* Brand Logo */}
            <a
              id="navbar-logo-link"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="nav__brand focus:outline-none flex items-center"
              aria-label="Aakar Digital Home"
            >
              <img
                src="/AAKAR Digital Logo with Dynamic A Icon (1).png"
                alt="Aakar Digital"
                style={{ height: '60.9961px' }}
                className="w-auto h-[60.9961px] max-h-[61px] object-contain block mix-blend-multiply transition-transform hover:scale-105"
                loading="eager"
              />
            </a>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav-menu" className="nav__links hidden lg:flex" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    id={`nav-link-${link.id}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSection(link.id);
                      handleNavClick(link.href);
                    }}
                    className={`nav__link ${isActive ? 'is-active' : ''}`}
                  >
                    {isActive && (
                      <TabPillGlide layoutId="navbar-active-pill" className="nav__pill" />
                    )}
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right Action Zone */}
            <div className="nav__actions">
              {/* Direct Call / Contact Pill */}
              <a
                href={`tel:${cleanPhone || '+917008000000'}`}
                className="nav__call hidden xl:inline-flex"
                title="Call Aakar Digital"
              >
                <span className="nav__call-icon w-6 h-6 rounded-full bg-[#4a2372]/10 text-[#4a2372] grid place-items-center">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span className="nav__call-num font-mono">{BRAND_DATA.contact.phone}</span>
              </a>

              {/* Start Project CTA with Magnetic cursor lean & LeadBricks arrow swap */}
              <motion.button
                ref={ctaMagnetic.ref}
                data-magnetic-managed="true"
                style={{ x: ctaMagnetic.btnX, y: ctaMagnetic.btnY }}
                onPointerMove={ctaMagnetic.onPointerMove}
                onPointerLeave={ctaMagnetic.onPointerLeave}
                whileTap={{ scale: 0.97 }}
                id="navbar-start-project-btn"
                onClick={onOpenQuoteModal}
                className="btn btn--primary nav__cta"
              >
                <motion.span style={{ x: ctaMagnetic.innerX, y: ctaMagnetic.innerY }}>
                  Start a Project
                </motion.span>
                <motion.span
                  style={{ x: ctaMagnetic.innerX, y: ctaMagnetic.innerY }}
                  className="arrow-swap"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.span>
              </motion.button>

              {/* Mobile Burger Toggle */}
              <button
                id="mobile-menu-toggle-btn"
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="nav__burger lg:hidden"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-[#17111f]" strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5 text-white" strokeWidth={2.25} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Origin-Aware Frosted Glass Mobile Drawer (grows from top-right menu button) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.16, borderRadius: '48px' }}
            animate={{ opacity: 1, scale: 1, borderRadius: '0px' }}
            exit={{ opacity: 0, scale: 0.16, borderRadius: '48px' }}
            transition={{ type: 'spring', stiffness: 360, damping: 32, mass: 0.85 }}
            style={{ transformOrigin: 'calc(100% - 34px) 34px' }}
            className="drawer fixed inset-0 z-50 lg:hidden flex flex-col justify-between bg-[#f7f4f8]/95 backdrop-blur-2xl p-6 sm:p-8"
          >
            <div>
              {/* Top row */}
              <div className="flex items-center justify-between pb-6 border-b border-[#4a2372]/15">
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#home');
                  }}
                  className="focus:outline-none flex items-center"
                  aria-label="Aakar Digital Home"
                >
                  <img
                    src="/AAKAR Digital Logo with Dynamic A Icon (1).png"
                    alt="Aakar Digital"
                    className="h-10 sm:h-11 w-auto max-h-[44px] object-contain block mix-blend-multiply"
                    loading="eager"
                  />
                </a>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-full bg-white shadow-sm border border-[#4a2372]/15 grid place-items-center text-[#2A1245]"
                  aria-label="Close Navigation"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Links */}
              <nav className="drawer__links flex flex-col gap-2 py-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="drawer__link text-2xl font-black uppercase text-[#17111f] hover:text-[#4a2372] py-2 transition-colors flex items-center justify-between"
                    style={{ letterSpacing: '-0.03em' }}
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-5 h-5 text-[#4a2372]/40" />
                  </a>
                ))}
              </nav>
            </div>

            {/* Drawer Footer Details */}
            <div className="drawer__foot pt-6 border-t border-[#4a2372]/15 space-y-4">
              <div className="flex flex-col gap-1 text-sm text-[#463f52]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4a2372]">Direct Inquiries:</span>
                <a href={`mailto:${BRAND_DATA.contact.email}`} className="font-semibold text-[#17111f]">
                  {BRAND_DATA.contact.email}
                </a>
                <span className="font-mono text-xs">{BRAND_DATA.location}</span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuoteModal();
                  }}
                  className="btn btn--primary flex-1 py-3 text-center justify-center"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>

                <a
                  href={`https://wa.me/${cleanPhone || '917008000000'}?text=${encodeURIComponent('Hello Aakar Digital')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-[#25d366] text-white grid place-items-center shadow-md flex-shrink-0"
                  aria-label="WhatsApp"
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
