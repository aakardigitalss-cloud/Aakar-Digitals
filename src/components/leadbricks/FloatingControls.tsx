import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { BRAND } from '../../data/leadbricksData';

export const FloatingControls: React.FC = () => {
  const [showWa, setShowWa] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const nearBottom = y + window.innerHeight > document.documentElement.scrollHeight - 160;
      setShowWa(y > 450 && !nearBottom);
      setShowToTop(y > 800);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <AnimatePresence>
        {showWa && (
          <motion.a
            className="wa-float"
            href={`https://wa.me/${BRAND.contact.whatsapp}?text=${encodeURIComponent(
              "Hi LeadBricks, I'd like to discuss a project for my business."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with LeadBricks on WhatsApp"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="wa-float__pulse" aria-hidden="true" />
            <svg
              width={26}
              height={26}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c1 .587 1.761.883 2.806.883 3.182 0 5.768-2.587 5.769-5.766.001-3.182-2.585-5.766-5.769-5.766zm3.376 8.21c-.144.405-.837.774-1.17.824-.312.045-.694.066-2.036-.492-1.616-.671-2.65-2.316-2.73-2.423-.08-.108-.65-8.66-.65-1.65 0-.79.414-1.18.56-1.332.146-.153.32-.191.427-.191.107 0 .214.002.308.007.1.005.234-.038.366.279.136.326.467 1.139.508 1.222.041.083.069.18.014.288-.055.108-.083.175-.165.27-.082.096-.173.214-.247.288-.082.083-.168.174-.072.339.096.165.428.706.918 1.142.632.563 1.164.737 1.33.82.165.083.262.069.36-.042.098-.111.417-.487.528-.654.111-.166.222-.139.373-.083.151.055.955.45 1.12.533.165.083.275.125.316.194.041.07.041.405-.103.81z" />
            </svg>
            <span className="wa-float__label">Chat with us</span>
          </motion.a>
        )}
      </AnimatePresence>

      {/* Back To Top Button */}
      <AnimatePresence>
        {showToTop && (
          <motion.button
            className="to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <svg className="to-top__ring" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="21" className="to-top__track" />
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                className="to-top__progress"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
            <ArrowUp width={18} height={18} strokeWidth={2.4} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
