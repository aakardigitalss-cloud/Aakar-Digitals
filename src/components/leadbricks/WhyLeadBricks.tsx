import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'motion/react';
import {
  Target,
  TrendingUp,
  Sparkles,
  BarChart3,
  BadgeDollarSign,
  Maximize2,
  Check,
} from 'lucide-react';
import { WHY_LEADBRICKS_PILLARS } from '../../data/leadbricksData';

const PILLAR_ICONS = [
  Target,
  TrendingUp,
  Sparkles,
  BarChart3,
  BadgeDollarSign,
  Maximize2,
];

const AnimatedCounter: React.FC<{ value: number; suffix?: string }> = ({
  value,
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="why-stat__num">
      <span aria-hidden="true">
        {displayValue}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
};

export const WhyLeadBricks: React.FC = () => {
  return (
    <section className="section why-section" aria-labelledby="why-title">
      <div className="container">
        {/* Header */}
        <div className="section-head section-head--split">
          <div className="section-head__title">
            <span className="eyebrow">Why LeadBricks</span>
            <h2 id="why-title" className="display">
              Built different. <span className="accent">Built for growth.</span>
            </h2>
          </div>
          <div className="section-head__aside">
            <p className="lead">
              One partner for the whole system — so strategy, creative, ads and technology finally
              pull in the same direction.
            </p>
          </div>
        </div>

        {/* Bento Grid with Pillars and Stats */}
        <div className="why__grid">
          {/* Card 1: Strategy First (Hero large dark card) */}
          <div className="hcard card--dark why why--strat">
            <div className="why-plan" aria-hidden="true">
              {['Audience', 'Offer', 'Channel', 'Funnel'].map((item, idx) => (
                <span key={item} className="why-plan__row" style={{ ['--i' as any]: idx }}>
                  <i className="why-plan__check">
                    <Check width={12} height={12} strokeWidth={3} />
                  </i>
                  <span className="why-plan__label">{item}</span>
                  <span className="why-plan__bar" />
                </span>
              ))}
            </div>

            <div>
              <span className="chip-icon chip-icon--dark" data-accent="purple">
                <Target width={20} height={20} strokeWidth={2} />
              </span>
              <h3 className="why__title why__title--big">{WHY_LEADBRICKS_PILLARS[0].title}</h3>
              <p className="why__text">{WHY_LEADBRICKS_PILLARS[0].text}</p>
            </div>
          </div>

          {/* Stat 1 */}
          <div className="hcard why why--stat1 why-stat">
            <AnimatedCounter value={10} suffix="+" />
            <p className="why-stat__label">Services in one connected system</p>
            <div className="why-spark" aria-hidden="true" />
          </div>

          {/* Card 2: Conversion Focused */}
          <div className="hcard why why--conv card--tint-pink">
            <span className="chip-icon" data-accent="pink">
              <TrendingUp width={20} height={20} strokeWidth={2} />
            </span>
            <div>
              <h3 className="why__title">{WHY_LEADBRICKS_PILLARS[1].title}</h3>
              <p className="why__text">{WHY_LEADBRICKS_PILLARS[1].text}</p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="hcard why why--stat2 why-stat card--tint-cyan">
            <AnimatedCounter value={100} suffix="%" />
            <p className="why-stat__label">Outcome-focused delivery</p>
          </div>

          {/* Card 3: Creative + Performance */}
          <div className="hcard why why--crea card--tint-yellow">
            <span className="chip-icon" data-accent="yellow">
              <Sparkles width={20} height={20} strokeWidth={2} />
            </span>
            <div>
              <h3 className="why__title">{WHY_LEADBRICKS_PILLARS[2].title}</h3>
              <p className="why__text">{WHY_LEADBRICKS_PILLARS[2].text}</p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="hcard why why--stat3 why-stat card--tint-yellow">
            <AnimatedCounter value={0} suffix="" />
            <p className="why-stat__label">Random marketing activity</p>
          </div>

          {/* Card 4: Data Driven */}
          <div className="hcard why why--data card--tint-cyan">
            <span className="chip-icon" data-accent="cyan">
              <BarChart3 width={20} height={20} strokeWidth={2} />
            </span>
            <div>
              <h3 className="why__title">{WHY_LEADBRICKS_PILLARS[3].title}</h3>
              <p className="why__text">{WHY_LEADBRICKS_PILLARS[3].text}</p>
            </div>
          </div>

          {/* Card 5: Transparent Pricing */}
          <div className="hcard why why--trans card--tint-purple">
            <span className="chip-icon" data-accent="purple">
              <BadgeDollarSign width={20} height={20} strokeWidth={2} />
            </span>
            <div>
              <h3 className="why__title">{WHY_LEADBRICKS_PILLARS[4].title}</h3>
              <p className="why__text">{WHY_LEADBRICKS_PILLARS[4].text}</p>
            </div>
          </div>

          {/* Card 6: Built to Scale */}
          <div className="hcard why why--scale">
            <span className="chip-icon" data-accent="purple">
              <Maximize2 width={20} height={20} strokeWidth={2} />
            </span>
            <div>
              <h3 className="why__title">{WHY_LEADBRICKS_PILLARS[5].title}</h3>
              <p className="why__text">{WHY_LEADBRICKS_PILLARS[5].text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
