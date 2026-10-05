import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import {
  Compass,
  Map,
  Palette,
  Rocket,
  LineChart,
  Layers,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { PROCESS_STEPS, BRAND } from '../../data/leadbricksData';

const STEP_ICONS = [Compass, Map, Palette, Rocket, LineChart, Layers];

export const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 55%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const fillPercent = useTransform(
    smoothProgress,
    (v) => `${Math.min(Math.max(v, 0), 1) * 100}%`
  );

  useEffect(() => {
    return smoothProgress.on('change', (latest) => {
      const total = PROCESS_STEPS.length;
      const stepIdx =
        latest <= 0.01 ? -1 : Math.min(total - 1, Math.floor(latest * total + 0.15));
      setActiveStep(stepIdx);
    });
  }, [smoothProgress]);

  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="container">
        {/* Header */}
        <div className="section-head section-head--split">
          <div className="section-head__title">
            <span className="eyebrow">How we build</span>
            <h2 id="process-title" className="display">
              Idea <span className="process__arrow">→</span> system{' '}
              <span className="accent">
                <span className="process__arrow">→</span> growth
              </span>
            </h2>
          </div>
          <div className="section-head__aside">
            <p className="lead">
              A clear, repeatable path from first conversation to scalable results — every stage
              feeds the next.
            </p>
          </div>
        </div>

        {/* Process Steps Rail & Grid */}
        <div className="process__track" ref={containerRef}>
          <div className="process__rail" aria-hidden="true">
            <motion.span
              className="process__fill"
              style={{ ['--p' as any]: fillPercent }}
            />
            <motion.span
              className="process__brick brick brick--yellow"
              style={{ ['--p' as any]: fillPercent }}
            />
          </div>

          <ol className="process__steps">
            {PROCESS_STEPS.map((step, idx) => {
              const IconComp = STEP_ICONS[idx];
              const isDone = idx <= activeStep;
              const isCurrent = idx === activeStep;

              return (
                <li
                  key={step.n}
                  className={`hcard process__step ${isDone ? 'is-done' : ''} ${
                    isCurrent ? 'is-current' : ''
                  }`}
                >
                  <div className="process__head">
                    <span className="process__n">{step.n}</span>
                    <span className="process__icon">
                      <IconComp width={20} height={20} strokeWidth={2} />
                    </span>
                  </div>

                  <h3 className="process__title">{step.title}</h3>
                  <p className="process__text">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Strategy Workshop Banner Card */}
        <div className="hcard card--dark process__banner">
          <div className="hcard__bg">
            <img
              src="/images/process-workshop.webp"
              alt="Strategy workshop at a whiteboard with a client team"
              className="hcard__img"
              style={{ objectPosition: '50% 30%' }}
            />
            <div className="hcard__overlay hcard__overlay--brand" />
          </div>

          <div className="process__banner-body">
            <span className="glass-chip">Step 01 · Discover</span>
            <h3 className="process__banner-title">
              Every engagement starts with a <span>strategy session.</span>
            </h3>
            <p className="process__banner-text">
              We learn your business, your customers and your numbers first — then build the plan
              around them.
            </p>

            <div className="process__banner-actions">
              <a
                href={`https://wa.me/${BRAND.contact.whatsapp}?text=${encodeURIComponent(
                  "Hi LeadBricks, I'd like to book a strategy call for my business."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--light"
              >
                <MessageCircle width={18} height={18} />
                <span>Book a strategy call</span>
              </a>

              <a
                href={`tel:${BRAND.contact.phone.replace(/\s+/g, '')}`}
                className="btn btn--glass-dark"
              >
                <Phone width={18} height={18} />
                <span>Call us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
