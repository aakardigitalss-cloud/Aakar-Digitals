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

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-zinc-200 relative my-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="p-8 sm:p-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">Inquiry Received!</h3>
            <p className="text-sm text-zinc-600 leading-relaxed max-w-sm mx-auto">
              Thank you, <strong className="text-zinc-900 font-semibold">{name}</strong>. We have noted your
              interest in <span className="font-bold text-[#FF5A1F]">{projectType}</span>. We will
              email you at <span className="font-semibold text-zinc-800">{email}</span> within 24 hours.
            </p>
            <div className="pt-4 flex flex-col gap-2.5">
              <a
                href={`https://wa.me/917008000000?text=Hi%20Aakar%20Digital,%20I%20am%20${encodeURIComponent(
                  name
                )}%20inquiring%20about%20${encodeURIComponent(projectType)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat Instantly on WhatsApp</span>
              </a>
              <button
                onClick={handleReset}
                className="w-full py-3 rounded-full border border-zinc-200 text-xs font-bold text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="border-b border-zinc-100 pb-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-mono font-bold uppercase tracking-[0.2em] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Quick Discovery Request</span>
              </div>
              <h3 className="text-2xl font-extrabold text-zinc-900 tracking-tight">
                Start Your Website Project
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 font-normal leading-relaxed mt-1">
                Tell us a few quick details and our team will get back to you with next steps.
              </p>
            </div>

            <div>
              <label htmlFor="quote-name" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                Your Name *
              </label>
              <input
                type="text"
                id="quote-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6] text-xs focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="quote-email" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="quote-email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@business.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6] text-xs focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="quote-phone" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  id="quote-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 00000 00000"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6] text-xs focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="quote-project-type" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                Selected Scope / Interest
              </label>
              <input
                type="text"
                id="quote-project-type"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                placeholder="e.g. Starter Package, Custom Store, Redesign"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6] text-xs focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="quote-notes" className="block text-xs font-bold text-zinc-700 uppercase tracking-wider mb-1">
                Brief Notes / Specific Goals
              </label>
              <textarea
                id="quote-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What does your website need to achieve? Any reference links?"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-[#FF5A1F] bg-[#FAF9F6] text-xs focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#e04a12] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Submit Discovery Request</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
