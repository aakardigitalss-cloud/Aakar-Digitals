import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  ArrowUpRight,
  Instagram,
  Facebook,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import { BRAND, SERVICES } from '../../data/leadbricksData';

const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000+',
  'Flexible / Need Advice',
];

interface FormDataState {
  name: string;
  business: string;
  phone: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  botcheck: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormDataState>({
    name: '',
    business: '',
    phone: '',
    email: '',
    service: '',
    budget: '',
    message: '',
    botcheck: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your full name';
    if (!formData.phone.trim()) errs.phone = 'Please enter your phone number';
    if (!formData.service) errs.service = 'Please select a service';
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('sending');

    // Build formatted message for WhatsApp
    const messageLines = [
      `*New Project Enquiry — LeadBricks*`,
      `*Name:* ${formData.name}`,
      formData.business ? `*Business:* ${formData.business}` : '',
      `*Phone:* ${formData.phone}`,
      formData.email ? `*Email:* ${formData.email}` : '',
      `*Service:* ${formData.service}`,
      formData.budget ? `*Budget:* ${formData.budget}` : '',
      formData.message ? `*Notes:* ${formData.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${BRAND.contact.whatsapp}?text=${encodeURIComponent(
      messageLines
    )}`;

    setTimeout(() => {
      setStatus('success');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 600);
  };

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__grid">
          {/* Left Intro Card */}
          <div className="hcard card--dark contact__intro">
            <div className="hcard__bg">
              <img
                src="/images/contact-meeting.webp"
                alt="LeadBricks team meeting with a client"
                className="hcard__img"
                style={{ objectPosition: '60% 30%' }}
              />
              <div className="hcard__overlay hcard__overlay--brand" />
            </div>

            <div className="contact__intro-bricks" aria-hidden="true">
              <i className="brick brick--cyan" />
              <i className="brick brick--pink" />
              <i className="brick brick--yellow" />
            </div>

            <span className="eyebrow eyebrow--dark">Start a project</span>

            <h2 id="contact-title" className="contact__title">
              Your next customer <span className="accent-yellow">is out there.</span>
            </h2>

            <p className="contact__lead">
              Tell us what you're building. We'll help you create the system to grow it.
            </p>
          </div>

          {/* Form Card */}
          <div className="hcard contact__form-card">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  className="contact__success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                >
                  <span className="contact__success-icon">
                    <CheckCircle2 width={44} height={44} className="text-emerald-500" />
                  </span>
                  <h3>WhatsApp is ready.</h3>
                  <p>
                    We prepared your details for WhatsApp — just hit send and the LeadBricks team
                    will take it from there.
                  </p>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => {
                      setStatus('idle');
                      setFormData({
                        name: '',
                        business: '',
                        phone: '',
                        email: '',
                        service: '',
                        budget: '',
                        message: '',
                        botcheck: '',
                      });
                    }}
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form__head">
                    <h3>Project enquiry</h3>
                    <span className="kicker">Takes under a minute</span>
                  </div>

                  <div className="form__fields">
                    {/* Name */}
                    <div className={`field ${errors.name ? 'has-error' : ''}`}>
                      <label htmlFor="f-name">Full name *</label>
                      <input
                        type="text"
                        id="f-name"
                        name="name"
                        autoComplete="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'f-name-err' : undefined}
                      />
                      {errors.name && (
                        <span id="f-name-err" className="field__error">
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Business Name */}
                    <div className="field">
                      <label htmlFor="f-business">Business name</label>
                      <input
                        type="text"
                        id="f-business"
                        name="business"
                        autoComplete="organization"
                        placeholder="Company / brand"
                        value={formData.business}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Phone */}
                    <div className={`field ${errors.phone ? 'has-error' : ''}`}>
                      <label htmlFor="f-phone">Phone *</label>
                      <input
                        type="tel"
                        id="f-phone"
                        name="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="+91"
                        value={formData.phone}
                        onChange={handleChange}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'f-phone-err' : undefined}
                      />
                      {errors.phone && (
                        <span id="f-phone-err" className="field__error">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="field">
                      <label htmlFor="f-email">Email</label>
                      <input
                        type="email"
                        id="f-email"
                        name="email"
                        autoComplete="email"
                        placeholder="you@business.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Service */}
                    <div className={`field ${errors.service ? 'has-error' : ''}`}>
                      <label htmlFor="f-service">Service required *</label>
                      <select
                        id="f-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        aria-invalid={!!errors.service}
                        aria-describedby={errors.service ? 'f-service-err' : undefined}
                      >
                        <option value="" disabled>
                          Choose a service
                        </option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <span id="f-service-err" className="field__error">
                          {errors.service}
                        </span>
                      )}
                    </div>

                    {/* Budget */}
                    <div className="field">
                      <label htmlFor="f-budget">Estimated budget</label>
                      <select
                        id="f-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                      >
                        <option value="">Select a range</option>
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="field field--full">
                      <label htmlFor="f-message">Message</label>
                      <textarea
                        id="f-message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about your goals, timeline and anything else we should know."
                        value={formData.message}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Honeypot */}
                    <input
                      type="text"
                      name="botcheck"
                      className="sr-only"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={formData.botcheck}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form__foot">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className={`btn btn--primary btn--block ${
                        status === 'sending' ? 'is-loading' : ''
                      }`}
                    >
                      <Send width={16} height={16} />
                      <span>{status === 'sending' ? 'Preparing…' : 'Send via WhatsApp'}</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Prefer WhatsApp Card */}
          <a
            href={`https://wa.me/${BRAND.contact.whatsapp}?text=${encodeURIComponent(
              "Hi LeadBricks, I'd like to discuss a project for my business."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hcard contact__wa"
          >
            <span className="contact__wa-icon">
              <MessageCircle width={28} height={28} className="text-[#25D366]" />
            </span>
            <div className="contact__wa-body">
              <h3 className="contact__wa-title">Prefer WhatsApp?</h3>
              <p className="contact__wa-cta">Chat directly with LeadBricks</p>
            </div>
            <ArrowUpRight width={20} height={20} className="arrow-swap" />
          </a>

          {/* Contact Direct Lines */}
          <div className="hcard contact__info">
            <p className="contact__info-kicker">Talk to us directly</p>

            <a
              href={`tel:${BRAND.contact.phone.replace(/\s+/g, '')}`}
              className="contact__line"
            >
              <span className="contact__line-icon">
                <Phone width={18} height={18} />
              </span>
              <span className="contact__line-body">
                <small>Call us</small>
                <span>{BRAND.contact.phone}</span>
              </span>
              <ArrowUpRight width={16} height={16} className="contact__line-go" />
            </a>

            <a href={`mailto:${BRAND.contact.email}`} className="contact__line">
              <span className="contact__line-icon">
                <Mail width={18} height={18} />
              </span>
              <span className="contact__line-body">
                <small>Email us</small>
                <span>{BRAND.contact.email}</span>
              </span>
              <ArrowUpRight width={16} height={16} className="contact__line-go" />
            </a>

            <div className="contact__social">
              <small>Follow our work</small>
              <div className="contact__social-row">
                <a
                  href={BRAND.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn social-btn--instagram"
                  aria-label="LeadBricks on Instagram"
                >
                  <Instagram width={18} height={18} />
                </a>
                <a
                  href={BRAND.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn social-btn--facebook"
                  aria-label="LeadBricks on Facebook"
                >
                  <Facebook width={18} height={18} />
                </a>
                <a
                  href={BRAND.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn social-btn--linkedin"
                  aria-label="LeadBricks on LinkedIn"
                >
                  <Linkedin width={18} height={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
