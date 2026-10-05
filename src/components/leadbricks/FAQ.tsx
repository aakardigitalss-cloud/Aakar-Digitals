import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, MessageCircle, Phone } from 'lucide-react';
import { FAQ_ITEMS, BRAND } from '../../data/leadbricksData';

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq__layout">
        {/* Left Side */}
        <div className="faq__side">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title" className="display">
              Clear <span className="accent">answers.</span>
            </h2>
            <p className="lead">
              Everything you need to know about working with LeadBricks.
            </p>
          </div>

          <div className="hcard faq__help card--tint-purple">
            <h3 className="faq__help-title">Have another question?</h3>
            <p className="faq__help-text">
              We're here to help. Talk directly to our team for quick advice.
            </p>
            <div className="faq__help-actions">
              <a
                href={`https://wa.me/${BRAND.contact.whatsapp}?text=${encodeURIComponent(
                  "Hi LeadBricks, I have a question about your services."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <MessageCircle width={16} height={16} />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`tel:${BRAND.contact.phone.replace(/\s+/g, '')}`}
                className="btn btn--secondary btn--sm"
              >
                <Phone width={16} height={16} />
                <span>{BRAND.contact.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Accordion */}
        <div className="faq__list" role="region" aria-label="Frequently Asked Questions">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`faq__item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  className="faq__q"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-ans-${idx}`}
                >
                  <span>{item.q}</span>
                  <span className="faq__icon" aria-hidden="true">
                    {isOpen ? (
                      <Minus width={18} height={18} strokeWidth={2.4} />
                    ) : (
                      <Plus width={18} height={18} strokeWidth={2.4} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-ans-${idx}`}
                      role="region"
                      className="faq__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="faq__a-inner">
                        <p>{item.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
