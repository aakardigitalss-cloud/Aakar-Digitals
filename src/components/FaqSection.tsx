import React, { useState } from 'react';
import { ChevronDown, Plus, Minus, ArrowRight } from 'lucide-react';

interface FaqSectionProps {
  onOpenQuoteModal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenQuoteModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How much does a website cost?',
      answer:
        'Our website packages start from ₹9,999 for foundational business websites. The final cost depends on the number of pages, custom design depth, e-commerce features, and API integrations you require. We provide a transparent, itemized quote with zero hidden charges.',
    },
    {
      question: 'How long does it take to build a website?',
      answer:
        'A standard 5–10 page business website typically takes 2 to 3 weeks from initial kickoff to final deployment. More complex websites, e-commerce stores, or custom web applications take 4 to 6 weeks. Every project adheres strictly to our 10-step milestone schedule.',
    },
    {
      question: 'Will my website be mobile-friendly?',
      answer:
        'Yes, 100%. We design mobile-first. Your website is rigorously tested on real iOS, Android, tablet, laptop, and desktop screens to ensure flawless responsiveness, sharp typography, and ultra-fast touch interactions.',
    },
    {
      question: 'Do you provide domain and hosting setup?',
      answer:
        'Yes. We help you choose, configure, and connect your custom domain name, SSL security certificates, business email accounts, and reliable high-speed cloud hosting (Vercel, AWS, or your preferred provider).',
    },
    {
      question: 'Can you redesign my existing website?',
      answer:
        'Absolutely. We frequently redesign outdated, slow, or poorly converting websites. We preserve your existing search rankings (SEO URLs) while giving your brand a modern, high-converting digital form.',
    },
    {
      question: 'Do you offer support after launch?',
      answer:
        'Yes. Every project includes complimentary post-launch support (1 to 6 months depending on package). We also offer monthly retainer plans for continuous feature updates, security audits, backups, and content updates.',
    },
  ];

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (matches reference design) */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-3">
            Got{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
              Questions?
            </span>{' '}
            <span className="text-[#FF5A1F] font-heading font-extrabold">We've Got Answers.</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            Everything you need to know about our pricing, timelines, and post-launch support.
          </p>
        </div>

        {/* FAQ Accordion List (matches reference design) */}
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-white ${
                  isOpen
                    ? 'border-[#FF5A1F] shadow-sm'
                    : 'border-zinc-200/90 hover:border-zinc-300'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 sm:p-6 flex items-center justify-between text-left gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`text-base sm:text-lg font-bold transition-colors ${
                      isOpen ? 'text-[#FF5A1F]' : 'text-[#111111]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#FFF0E8] text-[#FF5A1F]'
                        : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-zinc-600 leading-relaxed border-t border-zinc-100 animate-in fade-in duration-150">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-10 text-center">
          <p className="text-sm font-medium text-zinc-700 mb-3">
            Have a custom requirement or question not listed here?
          </p>
          <button
            onClick={onOpenQuoteModal}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-50 border border-zinc-300 text-xs sm:text-sm font-bold text-[#111111] hover:text-[#FF5A1F] transition-all shadow-2xs cursor-pointer"
          >
            <span>Ask Us Directly</span>
            <ArrowRight className="w-4 h-4 text-[#FF5A1F]" />
          </button>
        </div>
      </div>
    </section>
  );
};
