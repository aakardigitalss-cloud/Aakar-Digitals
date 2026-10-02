import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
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
    if (!formData.country.trim()) errs.country = 'Please enter your country/location';
    if (!formData.projectDetails.trim()) {
      errs.projectDetails = 'Please provide brief details about your project goals';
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

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      businessName: '',
      email: '',
      country: '',
      projectType: 'Website Design & Development',
      budget: '₹50,000 – ₹1,00,000',
      timeline: 'Within 1 Month',
      projectDetails: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start a Conversation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-4">
            Tell Us What You're Building, and Let's{' '}
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1.5">
              Give It a
            </span>
            <span className="text-[#FF5A1F] font-heading font-extrabold">Digital Form.</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            Fill out the project inquiry below with your requirements or reach out directly via
            email or WhatsApp. We review all inquiries within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Details & Operating Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-zinc-200/90 shadow-2xs space-y-6">
              <h3 className="text-xl font-bold text-zinc-900 border-b border-zinc-100 pb-4">
                Direct Contact Channels
              </h3>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block">Email Address</span>
                    <a
                      href={`mailto:${BRAND_DATA.contact.email}`}
                      className="text-sm sm:text-base font-bold text-zinc-900 hover:text-[#FF5A1F] transition-colors"
                    >
                      {BRAND_DATA.contact.email}
                    </a>
                    <span className="text-xs text-zinc-400 block mt-0.5">
                      {BRAND_DATA.contact.emailPlaceholder}
                    </span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block">WhatsApp Direct</span>
                    <a
                      href="https://wa.me/917008000000?text=Hello%20Aakar%20Digital,%20I%20would%20like%20to%20discuss%20a%20website%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
                    >
                      {BRAND_DATA.contact.whatsapp}
                    </a>
                    <span className="text-xs text-zinc-400 block mt-0.5">
                      {BRAND_DATA.contact.whatsappPlaceholder}
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block">Headquarters</span>
                    <p className="text-sm font-bold text-zinc-900">
                      {BRAND_DATA.location}
                    </p>
                    <span className="text-xs text-zinc-500">
                      Serving Clients Across India & Internationally
                    </span>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-700 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-500 block">Operating Hours</span>
                    <p className="text-sm font-semibold text-zinc-900">
                      {BRAND_DATA.contact.businessHours}
                    </p>
                    <span className="text-xs text-zinc-500">
                      Replies typically within 24 business hours
                    </span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick CTA Button */}
              <div className="pt-2">
                <a
                  href="https://wa.me/917008000000?text=Hello%20Aakar%20Digital,%20I%20would%20like%20to%20discuss%20a%20website%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start WhatsApp Conversation</span>
                </a>
              </div>
            </div>

            {/* Privacy Promise */}
            <div className="p-5 rounded-2xl bg-[#FFF0E8]/50 border border-orange-200/60 flex items-center gap-3 text-xs text-zinc-700">
              <ShieldCheck className="w-5 h-5 text-[#FF5A1F] flex-shrink-0" />
              <span>
                Your project details remain confidential. We never share or sell your information.
              </span>
            </div>
          </div>

          {/* Right Column: Full Interactive Contact Form with Validation & Thank You View */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-zinc-200/90 shadow-sm">
            {submitted ? (
              <div
                id="contact-thank-you-view"
                className="py-12 text-center flex flex-col items-center justify-center space-y-4 animate-in fade-in zoom-in-95 duration-200"
              >
                <div className="w-16 h-16 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <span className="text-xs font-bold tracking-widest text-[#FF5A1F] uppercase font-mono">
                  Inquiry Received
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                  Thank You, {formData.name || 'Friend'}!
                </h3>
                <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
                  We have received your project details for{' '}
                  <span className="font-semibold text-zinc-800">
                    {formData.businessName || 'your business'}
                  </span>
                  . Our team will review your requirements and reply to{' '}
                  <span className="font-semibold text-zinc-800">{formData.email}</span> within 24
                  hours with preliminary thoughts and next steps.
                </p>

                <div className="pt-6 flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={resetForm}
                    className="px-6 py-2.5 rounded-full border border-zinc-300 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
                  >
                    Send Another Note
                  </button>
                  <a
                    href="https://wa.me/917008000000?text=Hello%20Aakar%20Digital,%20I%20just%20submitted%20a%20project%20inquiry%20on%20your%20website."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 flex items-center gap-1.5"
                  >
                    <span>Follow-Up on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-zinc-100 pb-4 mb-2">
                  <h3 className="text-xl font-bold text-zinc-900">Project Inquiry Form</h3>
                  <p className="text-xs text-zinc-500">
                    Tell us what your website needs to achieve. All fields marked with * are required.
                  </p>
                </div>

                {/* Name & Business Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-form-name" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="contact-form-name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Priya Sharma"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6]'
                      }`}
                    />
                    {errors.name && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.name}</span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-form-business" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Business Name
                    </label>
                    <input
                      type="text"
                      id="contact-form-business"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="e.g. Apex Health Clinic"
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6] text-sm focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Email & Country */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-form-email" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="contact-form-email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. priya@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6]'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.email}</span>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-form-country" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Country / Location *
                    </label>
                    <input
                      type="text"
                      id="contact-form-country"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder="e.g. India, USA, UK, UAE"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.country
                          ? 'border-red-500 bg-red-50/40'
                          : 'border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6]'
                      }`}
                    />
                    {errors.country && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.country}</span>
                    )}
                  </div>
                </div>

                {/* Project Type, Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="contact-form-project-type" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Project Type
                    </label>
                    <select
                      id="contact-form-project-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-zinc-200 bg-[#FAF9F6] text-xs font-medium focus:outline-none focus:border-[#FF5A1F]"
                    >
                      <option>Website Design</option>
                      <option>Website Development</option>
                      <option>Complete Redesign</option>
                      <option>E-commerce / Store</option>
                      <option>Custom Web Application</option>
                      <option>Website Maintenance</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-form-budget" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Target Budget
                    </label>
                    <select
                      id="contact-form-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-zinc-200 bg-[#FAF9F6] text-xs font-medium focus:outline-none focus:border-[#FF5A1F]"
                    >
                      <option>Starter Tier (₹6,999)</option>
                      <option>Business Tier (₹11,999)</option>
                      <option>Premium Tier (₹19,999)</option>
                      <option>Custom Scope (₹29,999+)</option>
                      <option>Flexible / Need Advice</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-form-timeline" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                      Timeline
                    </label>
                    <select
                      id="contact-form-timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-xl border border-zinc-200 bg-[#FAF9F6] text-xs font-medium focus:outline-none focus:border-[#FF5A1F]"
                    >
                      <option>Immediately (1–2 weeks)</option>
                      <option>Within 1 Month</option>
                      <option>1 – 3 Months</option>
                      <option>Planning Phase</option>
                    </select>
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label htmlFor="contact-form-details" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1.5">
                    Project Details *
                  </label>
                  <textarea
                    id="contact-form-details"
                    rows={4}
                    value={formData.projectDetails}
                    onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                    placeholder="Tell us about your business, the goals for your website, reference links you like, or any specific tools you need integrated..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                      errors.projectDetails
                        ? 'border-red-500 bg-red-50/40'
                        : 'border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6]'
                    }`}
                  />
                  {errors.projectDetails && (
                    <span className="text-xs text-red-500 mt-1 block">
                      {errors.projectDetails}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  className="w-full py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-[#FF5A1F] hover:bg-[#e04a12] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Project Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
