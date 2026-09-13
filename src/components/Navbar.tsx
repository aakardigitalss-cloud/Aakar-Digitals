import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { ArrowRight, Menu, X, PhoneCall, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuoteModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'services', 'work', 'case-studies', 'pricing', 'process', 'contact'];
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
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Case Studies', href: '#case-studies', id: 'case-studies' },
    { name: 'Pricing', href: '#pricing', id: 'pricing' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF9F6]/92 backdrop-blur-md shadow-sm border-b border-zinc-200/80 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              id="navbar-logo-link"
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="group focus:outline-none"
              aria-label="Aakar Digital Home"
            >
              <Logo size="md" />
            </a>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    id={`nav-link-${link.id}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`px-3.5 py-2 text-sm font-medium rounded-full transition-colors relative ${
                      isActive
                        ? 'text-[#FF5A1F] font-semibold'
                        : 'text-[#111111]/80 hover:text-[#FF5A1F]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-[#FF5A1F] rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Action CTA Buttons */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                id="navbar-quote-btn"
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#pricing');
                }}
                className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-700 hover:text-[#FF5A1F] border border-zinc-200 hover:border-zinc-300 rounded-full transition-colors bg-white/70 shadow-2xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FF5A1F]" />
                Explore Pricing
              </a>

              <button
                id="navbar-start-project-btn"
                onClick={onOpenQuoteModal}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#FF5A1F] hover:bg-[#e04a12] active:scale-[0.98] transition-all shadow-sm hover:shadow-md cursor-pointer group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              {/* Mobile hamburger button on small screens */}
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-zinc-800 hover:text-[#FF5A1F] hover:bg-white/80 border border-zinc-200 transition-colors"
                aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile toggle button when screen < sm */}
            <div className="sm:hidden flex items-center gap-2">
              <button
                id="mobile-nav-cta-mini"
                onClick={onOpenQuoteModal}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-[#FF5A1F]"
              >
                Start
              </button>
              <button
                id="mobile-menu-toggle-btn-small"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-zinc-800 hover:text-[#FF5A1F] bg-white border border-zinc-200"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-backdrop"
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-menu-panel"
            className="absolute top-[68px] left-4 right-4 bg-[#FAF9F6] border border-zinc-200 rounded-2xl p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1 border-b border-zinc-200 pb-3">
              <span className="text-[11px] font-bold tracking-widest text-[#FF5A1F] uppercase">
                Aakar Digital
              </span>
              <span className="text-xs text-[#6B6B6B]">
                Give Your Dreams a New Form.
              </span>
            </div>

            <div className="flex flex-col gap-1.5 py-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  id={`mobile-nav-link-${link.id}`}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`px-3 py-2.5 rounded-xl text-base font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#FFF0E8] text-[#FF5A1F] font-semibold'
                      : 'text-zinc-800 hover:bg-zinc-100 hover:text-[#FF5A1F]'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-zinc-200 flex flex-col gap-2.5">
              <button
                id="mobile-drawer-start-project-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FF5A1F] text-white font-semibold text-sm shadow-md"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                id="mobile-drawer-whatsapp-btn"
                href="https://wa.me/917008000000?text=Hello%20Aakar%20Digital,%20I%20would%20like%20to%20discuss%20a%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-zinc-300 text-zinc-700 font-medium text-xs hover:bg-white"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
