import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const FLOATING_BRICKS = [
  { c: 'yellow', x: '6%', y: '14%', w: 120, h: 44, r: -18, z: 1 },
  { c: 'cyan', x: '82%', y: '10%', w: 90, h: 34, r: 24, z: 0.7 },
  { c: 'pink', x: '88%', y: '62%', w: 130, h: 48, r: -30, z: 1.2 },
  { c: 'yellow', x: '64%', y: '82%', w: 56, h: 22, r: 12, z: 0.4 },
  { c: 'glass', x: '14%', y: '76%', w: 100, h: 38, r: 16, z: 0.6 },
  { c: 'cyan', x: '40%', y: '6%', w: 40, h: 16, r: -8, z: 0.3 },
  { c: 'pink', x: '28%', y: '90%', w: 36, h: 14, r: 30, z: 0.3 },
];

export const CTA: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section className="section cta" ref={containerRef} aria-labelledby="cta-title">
      <div className="container">
        <motion.div
          className="cta__card"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Background Image */}
          <div className="hcard__bg">
            <img
              src="/images/cta-success.webp"
              alt="Successful business partnership with LeadBricks"
              className="hcard__img"
              style={{ objectPosition: '50% 35%' }}
            />
            <div className="hcard__overlay hcard__overlay--deep" />
          </div>

          {/* Floating Parallax Bricks */}
          <div className="cta__bricks" aria-hidden="true">
            {FLOATING_BRICKS.map((b, idx) => {
              const yVal = useTransform(scrollYProgress, [0, 1], [80 * b.z, -80 * b.z]);
              return (
                <motion.span
                  key={idx}
                  className="cta__brick-wrap"
                  style={{
                    left: b.x,
                    top: b.y,
                    y: yVal,
                    filter: b.z < 0.5 ? 'blur(1.5px)' : undefined,
                  }}
                >
                  <span
                    className={`brick brick--${b.c} cta__brick`}
                    style={{
                      width: b.w,
                      height: b.h,
                      ['--r' as any]: `${b.r}deg`,
                      animationDelay: `${idx * -1.3}s`,
                    }}
                  />
                </motion.span>
              );
            })}
          </div>

          {/* Content */}
          <div className="cta__content">
            <h2 id="cta-title" className="cta__title">
              <span>Don't just</span>
              <span>get leads.</span>
              <span className="cta__shine">Build a pipeline.</span>
            </h2>

            <p className="cta__text">
              Build a marketing system that keeps your business moving.
            </p>

            <div className="cta__actions">
              <a href="#contact" className="btn btn--light btn--lg">
                <span>Let's build together</span>
                <ArrowRight width={18} height={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
