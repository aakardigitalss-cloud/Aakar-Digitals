import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, MessageSquare, Mail, Sparkles, ArrowRight } from 'lucide-react';
import { BRAND_DATA } from '../data/content';

interface QuickQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTopic?: string;
}

export const QuickQuoteModal: React.FC<QuickQuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedTopic = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(preselectedTopic || 'Website Design & Development');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setProjectType(preselectedTopic);
    }
  }, [preselectedTopic]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
    onClose();
  };

  const cleanWhatsApp = BRAND_DATA.contact.whatsapp.replace(/\D/g, '');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#160a27]/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div
        className="card max-w-lg w-full overflow-hidden shadow-lift border border-[#4a2372]/20 relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white shadow-xs text-[#2A1245] grid place-items-center hover:bg-zinc-100 transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="p-8 sm:p-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#25d366]/20 text-[#25d366] grid place-items-center mx-auto">
              <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#17111f] tracking-tight">
              Inquiry Received!
            </h3>
            <p className="text-sm text-[#463f52] leading-relaxed max-w-sm mx-auto">
              Thank you, <strong className="text-[#17111f]">{name}</strong>. We have noted your
              interest in <span className="font-bold text-[#4a2372]">{projectType}</span>. We will
              email you at <span className="font-semibold text-[#17111f]">{email}</span> within 24 hours.
            </p>
            <div className="pt-4 flex flex-col gap-2.5">
              <a
                href={`https://wa.me/${cleanWhatsApp || '917008000000'}?text=${encodeURIComponent(
                  `Hi Aakar Digital, I am ${name} inquiring about ${projectType}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn py-3 rounded-full bg-[#25d366] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#20ba59] transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Chat Instantly on WhatsApp</span>
              </a>
              <button
                onClick={handleReset}
                className="btn btn--ghost w-full py-3 text-xs uppercase tracking-wider"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="border-b border-[#4a2372]/10 pb-3">
              <div className="eyebrow inline-flex items-center gap-1.5 mb-2">
                <span className="brick brick--purple w-2 h-2 rounded-xs" />
                <span className="text-xs font-mono font-bold uppercase text-[#4a2372] tracking-wider">
                  QUICK DISCOVERY REQUEST
                </span>
              </div>
              <h3 className="text-2xl font-black uppercase text-[#17111f] tracking-tight">
                Start Your Website Project
              </h3>
              <p className="text-xs text-[#463f52] mt-1">
                Tell us about your requirements. No spam, obligation-free proposal.
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1">
                Project Category
              </label>
              <input
                type="text"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4a2372]/20 text-xs sm:text-sm font-semibold text-[#17111f] focus:outline-none focus:border-[#4a2372]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Mohanty"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4a2372]/20 text-xs sm:text-sm text-[#17111f] focus:outline-none focus:border-[#4a2372]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@business.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4a2372]/20 text-xs sm:text-sm text-[#17111f] focus:outline-none focus:border-[#4a2372]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 70080 00000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4a2372]/20 text-xs sm:text-sm text-[#17111f] focus:outline-none focus:border-[#4a2372]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#17111f] uppercase tracking-wider block mb-1">
                Brief Project Notes
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Target launch date, key features, reference links..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4a2372]/20 text-xs sm:text-sm text-[#17111f] focus:outline-none focus:border-[#4a2372]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#776f85]">Reviewed in 24h</span>
              <button type="submit" className="btn btn--primary btn--sm">
                <span>Submit Request</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
