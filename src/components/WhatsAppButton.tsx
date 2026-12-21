import React from 'react';
import { BRAND_DATA } from '../data/content';

export const WhatsAppButton: React.FC = () => {
  const whatsappNumber = BRAND_DATA.contact.whatsapp.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber || '917008000000'}?text=${encodeURIComponent(
    'Hello Aakar Digital, I would like to discuss a project.'
  )}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 sm:gap-3 max-w-[calc(100vw-2rem)] pointer-events-none" style={{ right: 'max(1rem, env(safe-area-inset-right))', bottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#5FFC7B] via-[#25D366] to-[#1DA851] text-white border border-white/30 shadow-[0_12px_28px_-8px_rgba(37,211,102,0.65),inset_0_1px_0_rgba(255,255,255,0.35)] hover:shadow-[0_16px_36px_-6px_rgba(37,211,102,0.85),inset_0_1px_0_rgba(255,255,255,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 select-none pointer-events-auto flex-shrink-0"
        aria-label="Chat with Aakar Digital on WhatsApp"
        title="Chat on WhatsApp"
      >
        {/* Original WhatsApp Icon */}
        <svg
          className="w-8 h-8 sm:w-9 sm:h-9 fill-white flex-shrink-0 drop-shadow-xs"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.84a8.18 8.18 0 01-5.83 2.41c-1.47 0-2.9-.38-4.16-1.11l-.3-.18-3.1.81.83-3.02-.2-.31a8.216 8.216 0 01-1.26-4.44c0-4.54 3.7-8.25 8.24-8.25zm4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.12-.22-.19-.47-.32z" />
        </svg>
      </a>
    </div>
  );
};
