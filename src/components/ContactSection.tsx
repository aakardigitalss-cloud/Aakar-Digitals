import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { BRAND_DATA } from '../data/content';
import { ContactFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    businessName: '',
    email: '',
    country: '',
    projectType: 'Website Design & Development',
    budget: '₹50,000 – ₹1,00,000',
    timeline: 'Within 1 Month',
    projectDetails: '',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              LET'S START A CONVERSATION
            </span>
          </div>

          <h2 id="contact-title" className="display section-head__title">
            GIVE YOUR PROJECT A <br />
            <span className="accent">DIGITAL FORM.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Fill out the project inquiry below or contact us directly. We review all requirements and
            respond within 24 hours with an actionable roadmap.
          </p>
        </div>

        {/* LeadBricks Split Contact Grid */}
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
                  <MessageSquare className="w-6 h-6 fill-current" />
                </span>
                <span className="glass-chip text-white text-xs font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#25d366] animate-ping" />
                  <span>Fastest Reply</span>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                Chat Directly on WhatsApp
              </h3>
              <p className="text-xs sm:text-sm text-white/80 mt-1">
                Immediate answers for project scopes, quotes, and technical questions.
              </p>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono font-bold text-[#fdb52b]">
                <span>{BRAND_DATA.contact.whatsapp}</span>
                <span className="group-hover:translate-x-1 transition-transform">Send Message →</span>
              </div>
            </a>

            {/* Direct Contact Channels Card */}
            <div className="card p-6 sm:p-7 space-y-5">
              <h4 className="text-lg font-black uppercase text-[#17111f] border-b border-[#4a2372]/10 pb-3">
                Direct Channels
              </h4>

              <div className="space-y-4">
                <a
                  href={`mailto:${BRAND_DATA.contact.email}`}
                  className="flex items-start gap-3.5 group hover:text-[#4a2372] transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center flex-shrink-0 group-hover:bg-[#4a2372] group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#776f85] block">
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
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#776f85] block">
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
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#776f85] block">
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
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#776f85] block">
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
                  <h3 className="text-2xl font-black uppercase text-[#17111f]">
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
                    <span className="text-xs font-mono font-black uppercase text-[#4a2372] tracking-wider block mb-2">
                      01. Select Project Type
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, projectType: type })}
                          className={`text-xs font-bold px-3.5 py-2 rounded-full transition-all cursor-pointer ${
                            formData.projectType === type
                              ? 'bg-[#4a2372] text-white shadow-xs'
                              : 'bg-white text-[#463f52] border border-[#4a2372]/15 hover:border-[#4a2372]/40'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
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
                    <span className="text-xs text-[#776f85]">
                      🔒 100% confidential. No spam, ever.
                    </span>

                    <button type="submit" className="btn btn--primary w-full sm:w-auto">
                      <span>Submit Project Inquiry</span>
                      <Send className="w-4 h-4 ml-1" />
                    </button>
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
