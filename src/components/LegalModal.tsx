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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-zinc-200 relative my-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#FF5A1F]" />
            <h3 className="text-lg font-bold text-zinc-900">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-600 flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto text-xs sm:text-sm text-zinc-600 space-y-4 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                At <strong>Aakar Digital</strong> ({BRAND_DATA.location}), we respect your privacy.
                This Privacy Policy describes how we collect, use, and handle your information when
                you interact with our website.
              </p>
              <h4 className="font-bold text-zinc-900 text-sm">1. Information We Collect</h4>
              <p>
                We collect personal information that you provide directly to us through project
                inquiry forms, emails, or direct messages, including your name, business name,
                email address, phone/WhatsApp number, and project specifications.
              </p>
              <h4 className="font-bold text-zinc-900 text-sm">2. How We Use Information</h4>
              <p>
                We use this information exclusively to communicate regarding your web development
                inquiries, prepare proposals, deliver contracted services, and provide ongoing
                technical support. We never sell, rent, or trade client information.
              </p>
              <h4 className="font-bold text-zinc-900 text-sm">3. Data Security</h4>
              <p>
                We implement appropriate security practices to protect your data against
                unauthorized access, alteration, or disclosure.
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to <strong>Aakar Digital</strong>. By accessing our website or engaging our
                services, you agree to comply with and be bound by the following terms.
              </p>
              <h4 className="font-bold text-zinc-900 text-sm">1. Service Scope</h4>
              <p>
                Aakar Digital provides website design, custom development, business integration,
                and technical maintenance services. All contracted deliverables are defined in an
                agreed Statement of Work prior to project commencement.
              </p>
              <h4 className="font-bold text-zinc-900 text-sm">2. Intellectual Property</h4>
              <p>
                Upon final payment settlement, clients retain full ownership of their custom website
                code and assets, subject to open-source licenses of underlying frameworks (e.g. React,
                Tailwind CSS).
              </p>
              <h4 className="font-bold text-zinc-900 text-sm">3. Governing Law</h4>
              <p>
                These terms are governed by the applicable laws of Odisha, India. Any disputes shall
                be subject to the jurisdiction of courts in Kataka, Odisha.
              </p>
            </>
          )}
        </div>

        <div className="p-4 bg-zinc-50 border-t border-zinc-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-zinc-900 text-white text-xs font-semibold hover:bg-zinc-800"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
