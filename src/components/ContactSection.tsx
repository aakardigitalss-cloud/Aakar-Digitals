import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Trash2 } from 'lucide-react';
import { BRAND_DATA } from '../data/content';
import { ContactFormData } from '../types';
import {
  TabPillGlide,
  VelocityTiltSlider,
  HoldToConfirmButton,
  ButtonToProgress,
} from './ui/MotionPrimitives';

const BUDGET_TIERS = [
  '₹7,000 – ₹12,000',
  '₹12,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000+',
];

export const ContactSection: React.FC = () => {
  const [budgetStep, setBudgetStep] = useState(3);
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    businessName: '',
    email: '',
    country: '',
    projectType: 'Website Design & Development',
    budget: BUDGET_TIERS[3],
    timeline: 'Within 1 Month',
    projectDetails: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const hasDraft = Boolean(
    formData.name || formData.businessName || formData.email || formData.country || formData.projectDetails
  );

  const handleClearDraft = () => {
    setFormData({
      name: '',
      businessName: '',
      email: '',
      country: '',
      projectType: 'Website Design & Development',
      budget: BUDGET_TIERS[3],
      timeline: 'Within 1 Month',
      projectDetails: '',
    });
    setBudgetStep(3);
    setErrors({});
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your full name';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.country.trim()) errs.country = 'Please enter your location/city';
    if (!formData.projectDetails.trim()) {
      errs.projectDetails = 'Please share a brief note about your project';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const cleanPhone = BRAND_DATA.contact.phone.replace(/\D/g, '');
  const cleanWhatsApp = BRAND_DATA.contact.whatsapp.replace(/\D/g, '');

  const projectTypes = [
    'Website Design & Development',
    'Custom Web Application',
    'AI-Assisted Development',
    'Website Redesign',
    'Performance Optimization',
  ];

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2.5 h-2.5 rounded-full" />
            <span className="font-bold tracking-wide text-[#4a2372] text-xs">
              Let's Start a Conversation
            </span>
          </div>

          <h2 id="contact-title" className="display section-head__title">
            GIVE YOUR PROJECT A <br />
            <span className="accent">DIGITAL FORM.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-normal">
            Fill out the project inquiry below or contact us directly. We review all requirements and
            respond within 24 hours with an actionable roadmap.
          </p>
        </div>

        {/* Split Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            {/* WhatsApp Quick Connect Card */}
            <a
              href={`https://wa.me/${cleanWhatsApp || '917008000000'}?text=${encodeURIComponent(
                'Hello Aakar Digital, I would like to discuss a web project.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card card--dark p-6 sm:p-7 block hover:scale-[1.01] transition-transform duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="w-12 h-12 rounded-2xl bg-[#25d366] text-white grid place-items-center shadow-lg">
                  <svg
                    className="w-6 h-6 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.84a8.18 8.18 0 01-5.83 2.41c-1.47 0-2.9-.38-4.16-1.11l-.3-.18-3.1.81.83-3.02-.2-.31a8.216 8.216 0 01-1.26-4.44c0-4.54 3.7-8.25 8.24-8.25zm4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.22-.19-.47-.32z" />
                  </svg>
                </span>
                <span className="glass-chip text-white text-xs font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#25d366] animate-ping" />
                  <span>Fastest Reply</span>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Chat Directly on WhatsApp
              </h3>
              <p className="text-sm text-white/80 mt-1">
                Immediate answers for project scopes, quotes, and technical questions.
              </p>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono font-bold text-[#fdb52b]">
                <span>{BRAND_DATA.contact.whatsapp}</span>
                <span className="group-hover:translate-x-1 transition-transform">Send Message →</span>
              </div>
            </a>

            {/* Direct Contact Channels Card */}
            <div className="card p-6 sm:p-7 space-y-5">
              <h3 className="text-lg font-bold text-[#17111f] border-b border-[#4a2372]/10 pb-3">
                Direct Channels
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${BRAND_DATA.contact.email}`}
                  className="flex items-start gap-3.5 group hover:text-[#4a2372] transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center flex-shrink-0 group-hover:bg-[#4a2372] group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#776f85] block">
                      Email Inquiries
                    </span>
                    <span className="text-sm font-bold text-[#17111f] group-hover:text-[#4a2372]">
                      {BRAND_DATA.contact.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${cleanPhone || '+917008000000'}`}
                  className="flex items-start gap-3.5 group hover:text-[#4a2372] transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center flex-shrink-0 group-hover:bg-[#4a2372] group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#776f85] block">
                      Phone Call
                    </span>
                    <span className="text-sm font-bold text-[#17111f] font-mono group-hover:text-[#4a2372]">
                      {BRAND_DATA.contact.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#776f85] block">
                      Office Location
                    </span>
                    <span className="text-sm font-bold text-[#17111f]">
                      {BRAND_DATA.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#776f85] block">
                      Business Hours
                    </span>
                    <span className="text-xs text-[#463f52]">
                      {BRAND_DATA.contact.businessHours}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form Card */}
          <div className="lg:col-span-7">
            <div className="card p-6 sm:p-10 shadow-soft">
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fade-in">
                  <span className="w-16 h-16 rounded-full bg-[#25d366]/20 text-[#25d366] mx-auto grid place-items-center">
                    <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                  </span>
                  <h3 className="text-2xl font-bold text-[#17111f]">
                    Inquiry Received!
                  </h3>
                  <p className="text-sm text-[#463f52] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#17111f]">{formData.name}</strong>. Our engineering
                    team will review your project details and contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn btn--primary btn--sm mt-4"
                  >
                    <span>Send Another Inquiry</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase text-[#4a2372] tracking-wider block mb-2">
                      01. Select Project Type
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => {
                        const isSelected = formData.projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormData({ ...formData, projectType: type })}
                            className={`relative text-xs font-bold px-3.5 py-2 rounded-full transition-colors cursor-pointer ${
                              isSelected
                                ? 'text-white'
                                : 'bg-white text-[#463f52] border border-[#4a2372]/15 hover:border-[#4a2372]/40'
                            }`}
                          >
                            {isSelected && (
                              <TabPillGlide
                                layoutId="contact-project-type-pill"
                                className="absolute inset-0 rounded-full bg-[#4a2372] shadow-xs"
                              />
                            )}
                            <span className={`relative z-10 transition-colors ${isSelected ? 'text-white' : 'text-[#463f52]'}`}>
                              {type}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 02. Interactive Velocity-Tilt Budget Range Slider */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-bold uppercase text-[#4a2372] tracking-wider">
                        02. Estimated Investment Range
                      </span>
                      <span className="text-xs font-mono font-bold text-[#17111f]">
                        {formData.budget}
                      </span>
                    </div>
                    <VelocityTiltSlider
                      value={budgetStep}
                      min={0}
                      max={BUDGET_TIERS.length - 1}
                      step={1}
                      onChange={(stepIdx) => {
                        setBudgetStep(stepIdx);
                        setFormData({ ...formData, budget: BUDGET_TIERS[stepIdx] });
                      }}
                      formatLabel={(idx) => BUDGET_TIERS[idx]}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ramesh Mohanty"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#4a2372]/20 text-[#17111f] text-sm focus:outline-none focus:border-[#4a2372] focus:ring-2 focus:ring-[#4a2372]/20"
                      />
                      {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name}</span>}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1.5">
                        Business / Organization
                      </label>
                      <input
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="e.g. Acme Enterprises"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#4a2372]/20 text-[#17111f] text-sm focus:outline-none focus:border-[#4a2372] focus:ring-2 focus:ring-[#4a2372]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#4a2372]/20 text-[#17111f] text-sm focus:outline-none focus:border-[#4a2372] focus:ring-2 focus:ring-[#4a2372]/20"
                      />
                      {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email}</span>}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1.5">
                        Your Location / City *
                      </label>
                      <input
                        type="text"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        placeholder="e.g. Kataka, Bhubaneswar, Mumbai, London"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#4a2372]/20 text-[#17111f] text-sm focus:outline-none focus:border-[#4a2372] focus:ring-2 focus:ring-[#4a2372]/20"
                      />
                      {errors.country && <span className="text-xs text-red-500 mt-1 block">{errors.country}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1.5">
                      Tell Us About Your Project & Objectives *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.projectDetails}
                      onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                      placeholder="Share your goals, current website (if any), timeline expectations, and any specific requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#4a2372]/20 text-[#17111f] text-sm focus:outline-none focus:border-[#4a2372] focus:ring-2 focus:ring-[#4a2372]/20"
                    />
                    {errors.projectDetails && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.projectDetails}</span>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs text-[#776f85]">
                        🔒 100% confidential. No spam, ever.
                      </span>
                      {hasDraft && (
                        <HoldToConfirmButton
                          onConfirm={handleClearDraft}
                          label="Hold to Clear"
                          holdingLabel="Keep holding..."
                          icon={<Trash2 className="w-3.5 h-3.5" />}
                        />
                      )}
                    </div>

                    <ButtonToProgress
                      type="submit"
                      idleLabel="Submit Project Inquiry"
                      doneLabel="Inquiry Sent"
                      icon={<Send className="w-4 h-4 ml-1" />}
                      onTrigger={validate}
                      onComplete={() => setSubmitted(true)}
                      className="btn btn--primary w-full sm:w-auto"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
