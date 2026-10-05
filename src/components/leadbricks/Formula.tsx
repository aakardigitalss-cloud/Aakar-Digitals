import React from 'react';
import { motion } from 'motion/react';
import { Eye, ShieldCheck, Filter, UserCheck, ArrowRight } from 'lucide-react';
import { FORMULA_STEPS } from '../../data/leadbricksData';

const STEP_ICONS = [Eye, ShieldCheck, Filter, UserCheck];
const RUNNER_COLORS = ['cyan', 'pink', 'yellow'];

export const Formula: React.FC = () => {
  return (
    <section id="formula" className="section formula" aria-labelledby="formula-title">
      <div className="container">
        <div className="night-panel formula__panel">
          {/* Header */}
          <div className="section-head section-head--split">
            <div className="section-head__title">
              <span className="eyebrow eyebrow--dark">The LeadBricks formula</span>
              <h2 id="formula-title" className="display display--light">
                From attention <span className="accent-yellow">to customer.</span>
              </h2>
            </div>
            <div className="section-head__aside">
              <p className="lead lead--light">
                Four bricks, placed in order. Skip one and the whole wall wobbles — that's why
                every piece of your marketing is built to move people one step closer.
              </p>
            </div>
          </div>

          {/* Animated Rail */}
          <div className="formula__rail" aria-hidden="true">
            <span className="formula__line" />
            {FORMULA_STEPS.map((step, idx) => (
              <span
                key={step.title}
                className={`formula__station formula__station--${step.color}`}
                style={{ ['--i' as any]: idx }}
              >
                {step.title}
              </span>
            ))}
            {RUNNER_COLORS.map((color, idx) => (
              <span
                key={color}
                className="formula__runner"
                style={{ ['--d' as any]: `${idx * -1.6}s` }}
              >
                <i className={`brick brick--${color}`} />
              </span>
            ))}
          </div>

          {/* 4 Step Cards */}
          <ol className="formula__steps">
            {FORMULA_STEPS.map((step, idx) => {
              const IconComp = STEP_ICONS[idx];
              return (
                <li key={step.title} className="hcard card--night formula__step">
                  <div className="formula__head">
                    <span className="formula__num">0{idx + 1}</span>
                    <span className={`formula__icon formula__icon--${step.color}`}>
                      <IconComp width={20} height={20} strokeWidth={2} />
                    </span>
                  </div>

                  <h3 className="formula__title">{step.title}</h3>
                  <p className="formula__text">{step.text}</p>

                  <div className="formula__stack" aria-hidden="true">
                    {Array.from({ length: idx + 1 }).map((_, bIdx) => (
                      <i
                        key={bIdx}
                        className={`brick brick--${FORMULA_STEPS[bIdx].color}`}
                      />
                    ))}
                  </div>

                  {idx < FORMULA_STEPS.length - 1 && (
                    <span className="formula__arrow" aria-hidden="true">
                      <ArrowRight width={18} height={18} strokeWidth={2.4} />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Tagline */}
          <p className="formula__tagline">
            <span className="formula__tag-bricks" aria-hidden="true">
              <i className="brick brick--cyan" />
              <i className="brick brick--pink" />
              <i className="brick brick--yellow" />
            </span>
            Every brick has a purpose.
          </p>
        </div>
      </div>
    </section>
  );
};
