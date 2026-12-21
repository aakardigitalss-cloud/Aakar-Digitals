import React, { useMemo, useState } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_DATA } from '../data/content';
import { SearchExpand, MagneticButton } from './ui/MotionPrimitives';

interface FaqSectionProps {
  onOpenQuoteModal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenQuoteModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [query, setQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_DATA;
    return FAQ_DATA.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        (f.category && f.category.toLowerCase().includes(q))
    );
  }, [query]);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              TRANSPARENT ANSWERS
            </span>
          </div>

          <h2 id="faq-title" className="display section-head__title">
            FREQUENTLY ASKED <br />
            <span className="accent">QUESTIONS.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Have questions before getting started? Here are clear, upfront answers about our process,
            pricing, and technical standards.
          </p>
        </div>

        {/* Search Expand Bar */}
        <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between gap-3">
          <span className="text-xs font-mono font-bold text-[#776f85]">
            {filteredFaqs.length} {filteredFaqs.length === 1 ? 'Question' : 'Questions'}
          </span>
          <SearchExpand
            value={query}
            onChange={(val) => {
              setQuery(val);
              setOpenIndex(0);
            }}
            placeholder="Search pricing, timeline, SEO..."
          />
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="card p-8 text-center text-sm text-[#463f52]">
              No matching answers for <strong className="text-[#17111f]">"{query}"</strong>.
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  id={`faq-item-${idx}`}
                  className={`card p-6 sm:p-7 transition-all duration-300 ${
                    isOpen ? 'shadow-lift border-[#4a2372]/30 ring-1 ring-[#4a2372]/20' : 'hover:border-[#4a2372]/25'
                  }`}
                >
                  <button
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-lg bg-[#4a2372]/10 text-[#4a2372] font-mono font-black text-xs grid place-items-center flex-shrink-0">
                        0{idx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-black uppercase text-[#17111f] tracking-tight">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full grid place-items-center flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? 'bg-[#4a2372] text-white rotate-180' : 'bg-white shadow-2xs text-[#4a2372]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-[#4a2372]/10 text-xs sm:text-sm text-[#463f52] leading-relaxed font-normal pl-11">
                          <p>{faq.answer}</p>
                          {faq.category && (
                            <span className="inline-block mt-3 text-[11px] font-mono font-bold text-[#4a2372] bg-[#4a2372]/10 px-2 py-0.5 rounded">
                              Category: {faq.category}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Still have questions card */}
        <div className="max-w-4xl mx-auto card card--tint-purple mt-8 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-black uppercase text-[#17111f]">
              Have a question not listed here?
            </h4>
            <p className="text-xs sm:text-sm text-[#463f52] mt-1">
              Ask us directly via WhatsApp or schedule a quick discovery call.
            </p>
          </div>
          <MagneticButton onClick={onOpenQuoteModal} className="btn btn--primary flex-shrink-0">
            <span>Ask Our Team</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
