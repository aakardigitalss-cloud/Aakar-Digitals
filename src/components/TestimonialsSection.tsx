import React, { useState } from 'react';
import { Sparkles, MessageSquareQuote, HelpCircle, Shield, Check, Send } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [clientInput, setClientInput] = useState({
    name: '',
    company: '',
    country: '',
    project: '',
    feedback: '',
  });

  const testimonialQuestions = [
    'What problem were you trying to solve before working with Aakar Digital?',
    'What was the process like working with our team?',
    'What difference has the new website made for your business?',
    'What would you tell another business considering working with us?',
    'Is there anything specific about the project you’d like to highlight?',
  ];

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (clientInput.name && clientInput.feedback) {
      setFeedbackSubmitted(true);
    }
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Client Feedback Standard</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight mb-4">
            Testimonials & <span className="text-[#FF5A1F]">Honest Reviews.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#6B6B6B] leading-relaxed">
            As a newly established agency, we are committed to complete transparency: we never
            publish fabricated reviews or fake ratings. Client feedback will appear here as live
            client projects are completed.
          </p>
        </div>

        {/* Structured Placeholder Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Official PDF Testimonial Format Display */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-zinc-200/90 shadow-2xs">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 mb-6">
              <div className="flex items-center gap-2">
                <MessageSquareQuote className="w-6 h-6 text-[#FF5A1F]" />
                <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider">
                  Upcoming Client Reviews
                </span>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-medium">
                Active Client Intake
              </span>
            </div>

            {/* Placeholder Testimonial Card following Document Specification */}
            <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-dashed border-zinc-300 space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-500 text-xs">
                  A
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-800">[CLIENT NAME]</h4>
                  <p className="text-xs text-zinc-500 font-mono">[COMPANY] • [COUNTRY]</p>
                </div>
              </div>

              <div className="text-xs text-[#FF5A1F] font-bold font-mono">
                Project: [PROJECT NAME]
              </div>

              <p className="text-sm text-zinc-700 italic font-mono bg-white p-4 rounded-xl border border-zinc-200/70 leading-relaxed">
                “[REAL CLIENT TESTIMONIAL — Verified feedback will be showcased here upon project sign-off and permission.]”
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs text-zinc-500 bg-white p-4 rounded-xl border border-zinc-100">
              <Shield className="w-4 h-4 text-[#FF5A1F] flex-shrink-0" />
              <span>
                Aakar Digital Guarantee: No stock photos, no invented quotes, no deceptive stars.
              </span>
            </div>
          </div>

          {/* Right Column: Questions to Ask Clients for Testimonials (Document verbatim) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-7 sm:p-9 border border-zinc-200/90 shadow-2xs space-y-6">
            <div>
              <span className="text-xs font-bold text-[#FF5A1F] uppercase tracking-wider block mb-1">
                Our Evaluation Framework
              </span>
              <h3 className="text-lg font-bold text-zinc-900">
                Questions We Ask Clients After Launch
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                We interview every client post-delivery to measure real business impact:
              </p>
            </div>

            <div className="space-y-3">
              {testimonialQuestions.map((q, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-[#FAF9F6] border border-zinc-200/70 text-xs text-zinc-800"
                >
                  <span className="w-5 h-5 rounded-md bg-[#FFF0E8] text-[#FF5A1F] font-mono font-bold flex items-center justify-center flex-shrink-0 text-[11px]">
                    {idx + 1}
                  </span>
                  <span className="font-medium leading-relaxed">{q}</span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-zinc-400 italic">
              Are you an active or past client? Email your answers directly to{' '}
              <span className="text-zinc-700 font-semibold">contact@aakardigital.com</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
