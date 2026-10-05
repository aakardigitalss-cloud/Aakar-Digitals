import React from 'react';

const WORDS = ['Strategy', 'Creative', 'Performance', 'Technology', 'Automation'];

export const Trust: React.FC = () => {
  return (
    <section className="trust" aria-label="Everything under one roof">
      <div className="trust__bands">
        {/* Back Band */}
        <div className="trust__band trust__band--back" aria-hidden="true">
          <div className="trust__track trust__track--reverse">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="trust__small">
                Building growth · Brick by brick · Building growth · Brick by brick ·&nbsp;
              </span>
            ))}
          </div>
        </div>

        {/* Front Band */}
        <div className="trust__band trust__band--front">
          <div className="trust__track">
            {[0, 1, 2, 3].map((repeatIdx) => (
              <div key={repeatIdx} className="trust__group" aria-hidden={repeatIdx > 0}>
                {WORDS.map((word, wIdx) => (
                  <React.Fragment key={word}>
                    <span className="trust__word">{word}</span>
                    <span
                      className={`trust__x trust__x--${wIdx % 3}`}
                      aria-hidden="true"
                    >
                      ×
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <p className="trust__text">
          Everything your business needs to grow online —{' '}
          <strong>under one roof.</strong>
        </p>
      </div>
    </section>
  );
};
