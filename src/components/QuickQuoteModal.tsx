import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_DATA } from '../data/content';
import { ButtonToProgress } from './ui/MotionPrimitives';

interface QuickQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTopic?: string;
  origin?: { x: number; y: number } | null;
}

export const QuickQuoteModal: React.FC<QuickQuoteModalProps> = ({
  isOpen,
  onClose,
  preselectedTopic = '',
  origin,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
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

  const validateAndTrigger = () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return false;
    }
    return Boolean(name.trim() && email.trim() && email.includes('@'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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

  const offsetX =
    origin && typeof window !== 'undefined' ? origin.x - window.innerWidth / 2 : 0;
  const offsetY =
    origin && typeof window !== 'undefined' ? origin.y - window.innerHeight / 2 : 24;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] bg-[#160a27]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.25, x: offsetX, y: offsetY }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.25, x: offsetX, y: offsetY }}
            transition={{ type: 'spring', stiffness: 360, damping: 30, mass: 0.8 }}
            className="max-w-md w-full max-h-[82vh] overflow-y-auto rounded-3xl bg-white/65 backdrop-blur-[22px] backdrop-saturate-[180%] border border-white/90 shadow-[0_0_0_1px_rgba(74,35,114,0.12),0_24px_60px_-20px_rgba(22,10,39,0.45)] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/65 backdrop-blur-md border border-white/80 shadow-xs text-[#2A1245] grid place-items-center hover:bg-white/90 transition-colors cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="p-6 sm:p-7 text-center space-y-3.5">
                <div className="w-12 h-12 rounded-full bg-[#25d366]/20 text-[#25d366] grid place-items-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase text-[#17111f] tracking-tight">
                  Inquiry Received!
                </h3>
                <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed max-w-sm mx-auto">
                  Thank you, <strong className="text-[#17111f]">{name}</strong>. We have noted your
                  interest in <span className="font-bold text-[#4a2372]">{projectType}</span>. We will
                  email you at <span className="font-semibold text-[#17111f]">{email}</span> within 24 hours.
                </p>
                <div className="pt-3 flex flex-col gap-2">
                  <a
                    href={`https://wa.me/${cleanWhatsApp || '917008000000'}?text=${encodeURIComponent(
                      `Hi Aakar Digital, I am ${name} inquiring about ${projectType}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn py-2.5 rounded-full bg-[#25d366] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#20ba59] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Chat Instantly on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn btn--ghost btn--sm w-full justify-center text-xs uppercase tracking-wider"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-3.5">
                <div className="border-b border-[#4a2372]/10 pb-2.5 pr-8">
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-[#4a2372]/20 text-xs sm:text-sm font-semibold text-[#17111f] focus:outline-none focus:border-[#4a2372]"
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-[#4a2372]/20 text-xs sm:text-sm text-[#17111f] focus:outline-none focus:border-[#4a2372]"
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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-[#4a2372]/20 text-xs sm:text-sm text-[#17111f] focus:outline-none focus:border-[#4a2372]"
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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-[#4a2372]/20 text-xs sm:text-sm text-[#17111f] focus:outline-none focus:border-[#4a2372]"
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/60 border border-[#4a2372]/20 text-xs sm:text-sm text-[#17111f] focus:outline-none focus:border-[#4a2372]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#776f85]">Reviewed in 24h</span>
                  <ButtonToProgress
                    type="submit"
                    idleLabel="Submit Request"
                    doneLabel="Request Sent"
                    icon={<ArrowRight className="w-3.5 h-3.5 ml-1" />}
                    onTrigger={validateAndTrigger}
                    onComplete={() => setSubmitted(true)}
                    className="btn btn--primary btn--sm"
                  />
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
