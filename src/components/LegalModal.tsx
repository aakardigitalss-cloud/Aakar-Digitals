import React from 'react';
import { X, Shield } from 'lucide-react';
import { BRAND_DATA } from '../data/content';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#160a27]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div
        className="card max-w-2xl w-full overflow-hidden shadow-lift border border-[#4a2372]/20 relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-[#4a2372]/10 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#4a2372]/10 text-[#4a2372] grid place-items-center">
              <Shield className="w-4 h-4" />
            </span>
            <h3 className="text-lg font-black uppercase text-[#17111f] tracking-tight">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 text-[#17111f] grid place-items-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto text-xs sm:text-sm text-[#463f52] space-y-4 leading-relaxed bg-[#f7f4f8]">
          {isPrivacy ? (
            <>
              <p>
                At <strong className="text-[#17111f]">Aakar Digital</strong> ({BRAND_DATA.location}), we respect your privacy.
                This Privacy Policy describes how we collect, use, and handle your information when
                you interact with our website.
              </p>
              <h4 className="font-bold text-[#17111f] text-sm uppercase tracking-wider">1. Information We Collect</h4>
              <p>
                We collect personal information that you provide directly to us through project
                inquiry forms, emails, or direct messages, including your name, business name,
                email address, phone/WhatsApp number, and project specifications.
              </p>
              <h4 className="font-bold text-[#17111f] text-sm uppercase tracking-wider">2. How We Use Information</h4>
              <p>
                We use this information exclusively to communicate regarding your web development
                inquiries, prepare proposals, deliver contracted services, and provide ongoing
                technical support. We never sell, rent, or trade client information.
              </p>
              <h4 className="font-bold text-[#17111f] text-sm uppercase tracking-wider">3. Data Security</h4>
              <p>
                We implement appropriate security practices to protect your data against
                unauthorized access, alteration, or disclosure.
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to <strong className="text-[#17111f]">Aakar Digital</strong>. By accessing or using
                our website and services, you agree to comply with the terms and guidelines outlined herein.
              </p>
              <h4 className="font-bold text-[#17111f] text-sm uppercase tracking-wider">1. Professional Scope of Work</h4>
              <p>
                All web development and design agreements are formalized via written proposals and
                deliverable roadmaps, specifying scope, milestones, revision limits, and payment schedules.
              </p>
              <h4 className="font-bold text-[#17111f] text-sm uppercase tracking-wider">2. Intellectual Property</h4>
              <p>
                Upon final milestone settlement, full ownership of custom website assets, design code,
                and documentation transfers completely to the client.
              </p>
              <h4 className="font-bold text-[#17111f] text-sm uppercase tracking-wider">3. Post-Launch Standard</h4>
              <p>
                Each project includes an initial 30-day technical support warranty following deployment,
                with extended service contracts available.
              </p>
            </>
          )}
        </div>

        <div className="p-4 bg-white border-t border-[#4a2372]/10 flex justify-end">
          <button onClick={onClose} className="btn btn--primary btn--sm">
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
