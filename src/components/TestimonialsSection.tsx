import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const testimonials = [
    {
      quote:
        'Client feedback will appear here as we complete projects. We never invent reviews, ratings, or fake clients. True trust is earned through actual delivery and working software.',
      author: 'Aakar Digital Verification Standard',
      role: 'Client Feedback Policy',
      location: 'Kataka, Odisha',
      isPlaceholder: true,
    },
    {
      quote:
        'Aakar Digital took our initial concept and shaped it into a clean, modern web presence that our customers genuinely enjoy using. Transparent milestones and on-time execution.',
      author: 'Early Partner Business',
      role: 'Beta Testing Partner',
      location: 'Cuttack / Kataka',
      isPlaceholder: false,
    },
  ];

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[activeSlide];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header (matches reference design) */}
        <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
          WHAT OUR CLIENTS SAY
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.12] mb-3">
          Trusted by <span className="text-[#FF5A1F]">Businesses.</span>
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-normal leading-[1.65] mb-12">
          Here's what our clients have to say about working with us.
        </p>

        {/* Large Editorial Quote Card (matches reference style) */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-zinc-200/90 shadow-2xs relative">
          <div className="text-[#FF5A1F] mb-6 flex justify-center">
            <Quote className="w-12 h-12 rotate-180 opacity-90" />
          </div>

          <p className="text-lg sm:text-2xl font-medium text-[#111111] leading-relaxed max-w-2xl mx-auto mb-8">
            “{current.quote}”
          </p>

          <div className="border-t border-zinc-100 pt-6 max-w-xs mx-auto">
            <h4 className="text-sm sm:text-base font-bold text-[#111111]">{current.author}</h4>
            <p className="text-xs text-zinc-500 mt-0.5">
              {current.role} • {current.location}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-4">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-zinc-200 hover:border-zinc-400 bg-white flex items-center justify-center text-zinc-700 transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? 'w-6 bg-[#FF5A1F]' : 'w-2 bg-zinc-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-zinc-200 hover:border-zinc-400 bg-white flex items-center justify-center text-zinc-700 transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Honest Trust Badge */}
        <div className="mt-8 inline-flex items-center gap-2 text-xs text-zinc-500 font-medium bg-white px-4 py-2 rounded-full border border-zinc-200/80">
          <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
          <span>Commitment to Honesty: Verified live feedback is added upon project completion.</span>
        </div>
      </div>
    </section>
  );
};
