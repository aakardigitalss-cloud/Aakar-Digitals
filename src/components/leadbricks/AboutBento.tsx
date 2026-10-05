import React from 'react';
import { motion } from 'motion/react';
import { Target, TrendingUp, Sparkles, Layers } from 'lucide-react';
import { ABOUT_PILLARS } from '../../data/leadbricksData';

const WALL_ROWS = [
  ['Technology', 'Conversion'],
  ['Content', 'Advertising'],
  ['Strategy'],
];

const STATEMENT_LINES = [
  'Every campaign.',
  'Every creative.',
  'Every landing page.',
  'Every lead.',
];

const PILLAR_ICONS = [Target, TrendingUp, Sparkles, Layers];

export const AboutBento: React.FC = () => {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--split">
          <div className="section-head__title">
            <span className="eyebrow">Who we are</span>
            <h2 id="about-title" className="display">
              Marketing shouldn't <span className="accent">be random.</span>
            </h2>
          </div>
          <div className="section-head__aside">
            <p className="lead">
              Structured growth instead of random marketing — strategy, creative, ads, technology
              and conversion working as one system.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="about__grid">
          {/* Left Large Card: The Brick Wall */}
          <div className="hcard about__desc">
            <p className="about__big">
              <strong>LeadBricks</strong> is a growth-focused marketing agency helping startups,
              MSMEs and growing businesses build stronger digital foundations.
            </p>
            <p className="lead">
              Instead of random marketing activities, we create structured systems where strategy,
              content, advertising, technology and conversion work together.
            </p>

            <motion.div
              className="wall"
              aria-label="Our growth system: strategy, content, advertising, technology and conversion"
              role="img"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 0.2,
                    staggerDirection: -1,
                  },
                },
              }}
            >
              {WALL_ROWS.map((row, rIdx) => (
                <div key={rIdx} className={`wall__row wall__row--${rIdx}`}>
                  {row.map((item) => (
                    <motion.span
                      key={item}
                      className={`wall__brick${item === 'Conversion' ? ' wall__brick--key' : ''}`}
                      variants={{
                        hidden: { opacity: 0, y: -60, rotate: -6 },
                        show: {
                          opacity: 1,
                          y: 0,
                          rotate: 0,
                          transition: { type: 'spring', stiffness: 160, damping: 16 },
                        },
                      }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Pillars List */}
          <div className="about__pillars">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const IconComp = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div key={pillar.title} className={`hcard pillar card--tint-${pillar.accent}`}>
                  <span className="chip-icon" data-accent={pillar.accent}>
                    <IconComp width={20} height={20} strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="pillar__title">{pillar.title}</h3>
                    <p className="pillar__text">{pillar.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Statement Card with Image */}
          <div className="hcard card--dark about__statement">
            <div className="hcard__bg">
              <img
                src="/images/about-team.webp"
                alt="The LeadBricks team collaborating on client work"
                className="hcard__img"
                style={{ objectPosition: '50% 40%' }}
              />
              <div className="hcard__overlay" />
            </div>

            <div className="statement__lines">
              {STATEMENT_LINES.map((line, idx) => (
                <motion.p
                  key={line}
                  className="statement__line"
                  initial={{ opacity: 0.18 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 1, margin: '0px 0px -12% 0px' }}
                  transition={{ duration: 0.6, delay: idx * 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <div className="statement__end">
              <div className="statement__stack" aria-hidden="true">
                {['cyan', 'pink', 'purple', 'yellow'].map((color, idx) => (
                  <motion.i
                    key={color}
                    className={`brick brick--${color}`}
                    initial={{ opacity: 0, y: -80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      type: 'spring',
                      stiffness: 140,
                      damping: 14,
                      delay: 0.5 + idx * 0.16,
                    }}
                  />
                ))}
              </div>
              <p className="statement__final">
                Another brick in your <span>growth system.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
