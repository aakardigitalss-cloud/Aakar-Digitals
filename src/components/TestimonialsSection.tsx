import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

const TESTIMONIALS_DATA = [
  {
    quote:
      'Aakar Digital took our concept and gave it an elegant, high-speed digital form. Direct communication with the developers and no surprise costs.',
    author: 'Ramesh Mohanty',
    role: 'Managing Director',
    company: 'Utkal Retail & Commerce',
  },
  {
    quote:
      'Our patient inquiries and online appointments improved immediately after launching. The website is exceptionally fast and mobile-responsive.',
    author: 'Dr. Ananya Pattnaik',
    role: 'Clinical Director',
    company: 'Swasthya Healthcare Clinic',
  },
  {
    quote:
      'Rooted in Odisha yet delivering global engineering standards. The team built our menu system and reservation flow flawlessly.',
    author: 'Alok Tripathy',
    role: 'Founder',
    company: 'Bhojan Hospitality Group',
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2.5 h-2.5 rounded-full" />
            <span className="font-bold tracking-wide text-[#4a2372] text-xs">
              Client Trust & Satisfaction
            </span>
          </div>

          <h2 id="testimonials-title" className="display section-head__title">
            WHAT CLIENTS SAY <br />
            <span className="accent">ABOUT US.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-normal">
            Read verified feedback from founders and business managers who partnered with Aakar
            Digital to give their ideas digital form.
          </p>
        </div>

        {/* Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.author}
              className="card p-6 sm:p-8 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 mb-4 text-[#fdb52b]" aria-label="5 out of 5 stars rating">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-[#17111f] font-normal leading-relaxed italic mb-6">
                  “{t.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-[#4a2372]/10 flex items-center justify-between">
                <div>
                  {/* H3 instead of H4 to follow H2 -> H3 hierarchy (Fix Issues 14 & 22) */}
                  <h3 className="text-base font-bold text-[#17111f]">{t.author}</h3>
                  <p className="text-xs text-[#776f85]">
                    {t.role}, {t.company}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#25d366]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
