import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import { BRAND } from '../../data/leadbricksData';

interface NavbarProps {
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = '#home' }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav--scrolled' : ''} ${mobileOpen ? 'nav--open' : ''}`}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav__inner">
          <a
            href="#home"
            className="nav__brand"
            aria-label="LeadBricks — home"
            onClick={closeMenu}
          >
            <Logo animate tone="dark" size={26} />
          </a>

          <nav className="nav__links" aria-label="Primary">
            {BRAND.nav.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav__link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav__pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="nav__actions">
            <a
              className="nav__call"
              href={`tel:${BRAND.contact.phone.replace(/\s+/g, '')}`}
              aria-label={`Call LeadBricks on ${BRAND.contact.phone}`}
            >
              <span className="nav__call-icon">
                <Phone width={16} height={16} />
              </span>
              <span className="nav__call-num">{BRAND.contact.phone}</span>
            </a>

            <div className="nav__cta">
              <a href="#contact" className="btn btn--primary btn--sm">
                <span>Start a project</span>
                <ArrowUpRight width={16} height={16} />
              </a>
            </div>
          </div>

          <button
            className="nav__burger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="drawer__inner">
              <div className="drawer__brand">
                <Logo tone="light" size={32} />
              </div>

              <nav className="drawer__nav">
                {BRAND.nav.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="drawer__link"
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + idx * 0.06 }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight width={18} height={18} />
                  </motion.a>
                ))}
              </nav>

              <div className="drawer__footer">
                <a
                  href={`tel:${BRAND.contact.phone.replace(/\s+/g, '')}`}
                  className="drawer__contact-item"
                >
                  <Phone width={18} height={18} />
                  <span>{BRAND.contact.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${BRAND.contact.whatsapp}?text=Hi%20LeadBricks,%20I'd%20like%20to%20discuss%20a%20project.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer__contact-item"
                >
                  <MessageCircle width={18} height={18} />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="drawer__cta">
                  <a
                    href="#contact"
                    className="btn btn--light btn--block"
                    onClick={closeMenu}
                  >
                    Start a project
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
