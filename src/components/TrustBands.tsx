import React from 'react';

export const TrustBands: React.FC = () => {
  const frontWords = [
    'WEB DEVELOPMENT',
    'DIGITAL EXPERIENCES',
    'AI-ASSISTED DEVELOPMENT',
    'UI/UX ARCHITECTURE',
    'ODISHA TO THE WORLD',
    'PERFORMANCE FIRST',
    'CUSTOM WEB APPS',
    'CLOUD SCALE',
  ];

  const backWords = [
    'GIVE YOUR DREAMS A NEW FORM',
    'PURPOSE-DRIVEN CRAFTSMANSHIP',
    'PRODUCTION READY',
    '100% TRANSPARENCY',
    'KATAKA, ODISHA, INDIA',
    'HIGH PERFORMANCE CODE',
    'JAGANNATH-INSPIRED',
    'MODERN ARCHITECTURE',
  ];

  return (
    <section className="trust" aria-label="Values and credentials">
      <div className="trust__bands">
        {/* Back Band: Deep purple ribbon rotating +2.4deg, scrolling reverse */}
        <div className="trust__band trust__band--back" aria-hidden="true">
          <div className="trust__track trust__track--reverse">
            {[...backWords, ...backWords].map((phrase, i) => (
              <span key={i} className="trust__small">
                {phrase} ·
              </span>
            ))}
          </div>
        </div>

        {/* Front Band: Frosted glass ribbon rotating -2deg with blur & shadow, scrolling forward */}
        <div className="trust__band trust__band--front" aria-hidden="true">
          <div className="trust__track">
            {[...frontWords, ...frontWords].map((word, i) => (
              <div key={i} className="trust__group">
                <span className="trust__word">{word}</span>
                <span
                  className={`trust__x ${
                    i % 3 === 1 ? 'trust__x--1' : i % 3 === 2 ? 'trust__x--2' : ''
                  }`}
                >
                  ×
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="trust__text">
        We don't just build websites. We give your business a{' '}
        <strong>clear, working digital form</strong>.
      </p>
    </section>
  );
};
