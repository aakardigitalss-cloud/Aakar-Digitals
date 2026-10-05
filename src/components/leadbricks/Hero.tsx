import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowRight, Heart, Database, Share2 } from 'lucide-react';
import { BRAND } from '../../data/leadbricksData';

// Interactive Floating Bricks in Hero
const MAIN_BRICKS = [
  { color: 'cyan', cx: 80, cy: 72, w: 120, h: 68, rot: 38, depth: 26, from: { x: -180, y: -140, rotate: -50 } },
  { color: 'pink', cx: 154, cy: 140, w: 84, h: 76, rot: 40, depth: 40, radius: 24, from: { x: 160, y: -40, rotate: 60 } },
  { color: 'yellow', cx: 76, cy: 208, w: 120, h: 68, rot: -38, depth: 18, from: { x: -160, y: 170, rotate: 40 } },
];

const ACCENT_BRICKS = [
  { color: 'glass', x: 210, y: 10, w: 56, h: 24, rot: -14, depth: 60, delay: 1.2 },
  { color: 'glass', x: -30, y: 250, w: 44, h: 20, rot: 18, depth: 70, delay: 1.3 },
  { color: 'purple', x: 212, y: 236, w: 30, h: 14, rot: -30, depth: 90, delay: 1.4 },
];

interface MainBrickProps {
  b: typeof MAIN_BRICKS[0];
  idx: number;
  smoothX: any;
  smoothY: any;
}

const MainBrick: React.FC<MainBrickProps> = ({ b, idx, smoothX, smoothY }) => {
  const xVal = useTransform(smoothX, (v: number) => v * b.depth);
  const yVal = useTransform(smoothY, (v: number) => v * b.depth);

  return (
    <motion.div
      key={b.color}
      className="hero-bricks__slot"
      style={{
        left: b.cx - b.w / 2,
        top: b.cy - b.h / 2,
        width: b.w,
        height: b.h,
      }}
      initial={{ opacity: 0, ...b.from }}
      animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
      transition={{
        type: 'spring',
        stiffness: 60,
        damping: 14,
        mass: 1,
        delay: 0.7 + idx * 0.12,
      }}
    >
      <motion.div
        className="hero-bricks__float"
        style={{ x: xVal, y: yVal, animationDelay: `${idx * -2}s` }}
      >
        <span
          className={`brick brick--${b.color}`}
          style={{
            width: '100%',
            height: '100%',
            transform: `rotate(${b.rot}deg)`,
            borderRadius: b.radius || undefined,
          }}
        />
      </motion.div>
    </motion.div>
  );
};

interface AccentBrickProps {
  b: typeof ACCENT_BRICKS[0];
  idx: number;
  smoothX: any;
  smoothY: any;
}

const AccentBrick: React.FC<AccentBrickProps> = ({ b, idx, smoothX, smoothY }) => {
  const xVal = useTransform(smoothX, (v: number) => v * b.depth);
  const yVal = useTransform(smoothY, (v: number) => v * b.depth);

  return (
    <motion.div
      key={idx}
      className="hero-bricks__slot"
      style={{
        left: b.x,
        top: b.y,
        width: b.w,
        height: b.h,
      }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: b.delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="hero-bricks__float hero-bricks__float--slow"
        style={{ x: xVal, y: yVal }}
      >
        <span
          className={`brick brick--${b.color}`}
          style={{
            width: '100%',
            height: '100%',
            transform: `rotate(${b.rot}deg)`,
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export const Hero: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 80, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth - 0.5);
    mouseY.set(clientY / innerHeight - 0.5);
  };

  return (
    <section
      id="home"
      className="hero"
      onMouseMove={handleMouseMove}
      aria-labelledby="hero-title"
    >
      <div className="container">
        <motion.div
          className="hero__grid"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.08, delayChildren: 0.1 },
            },
          }}
        >
          {/* Main Hero Card */}
          <div className="hcard hero__main">
            {/* Interactive Floating Bricks Cluster */}
            <div className="hero-bricks" aria-hidden="true">
              {MAIN_BRICKS.map((b, idx) => (
                <MainBrick key={b.color} b={b} idx={idx} smoothX={smoothX} smoothY={smoothY} />
              ))}

              {ACCENT_BRICKS.map((b, idx) => (
                <AccentBrick key={idx} b={b} idx={idx} smoothX={smoothX} smoothY={smoothY} />
              ))}
            </div>

            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="eyebrow">Growth-focused marketing agency</span>
            </motion.div>

            {/* Animated Main Headline */}
            <h1 id="hero-title" className="hero__title">
              <span className="hero__title-line">Build your</span>
              <span className="hero__title-line">brand.</span>
              <span className="hero__title-line accent">
                Brick by
              </span>
              <span className="hero__title-line accent">
                brick.
                <motion.i
                  className="hero__brick-dot brick brick--yellow"
                  initial={{ y: -180, opacity: 0, rotate: -30 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 140,
                    damping: 12,
                    delay: 1.35,
                  }}
                />
              </span>
            </h1>

            {/* Description & CTAs */}
            <motion.div
              className="hero__foot"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="hero__desc">
                Strategy, creativity and performance marketing built to turn attention into leads
                and leads into customers.
              </p>

              <div className="hero__actions">
                <a href="#contact" className="btn btn--primary">
                  <span>Start growing</span>
                  <ArrowRight width={18} height={18} />
                </a>
                <a href="#services" className="btn btn--ghost">
                  <span>Explore services</span>
                  <ArrowUpRight width={18} height={18} />
                </a>
              </div>

              <div className="hero__supporting">
                <span>Strategy</span>
                <span>•</span>
                <span>Creativity</span>
                <span>•</span>
                <span>Performance</span>
                <span>•</span>
                <span>Growth</span>
              </div>
            </motion.div>
          </div>

          {/* Performance Marketing Card */}
          <a href="#services" className="hcard card--dark hero__perf">
            <div className="hcard__bg">
              <img
                src="/images/hero-strategy.webp"
                alt="Marketing team planning a campaign strategy"
                className="hcard__img"
                style={{ objectPosition: '50% 35%' }}
              />
              <div className="hcard__overlay" />
            </div>

            <div className="hcard__top">
              <span className="glass-chip">
                <span className="hero__live" aria-hidden="true" />
                Performance marketing
              </span>
              <span className="arrow-swap" aria-hidden="true">
                <ArrowUpRight width={18} height={18} />
              </span>
            </div>

            <div className="hcard__bottom">
              <ul className="hero__perf-tags" aria-label="Channels">
                <li className="glass-chip">Meta Ads</li>
                <li className="glass-chip">Google Ads</li>
                <li className="glass-chip">Retargeting</li>
              </ul>
              <h2 className="hcard__title">
                Campaigns built<br />to convert.
              </h2>
              <p className="hcard__text">
                Strategy, creative and media buying working as one team.
              </p>
            </div>
          </a>

          {/* Lead Generation Card */}
          <a href="#pricing" className="hcard hero__lead">
            <span className="kicker">Leads system</span>

            <div className="lead-flow" aria-hidden="true">
              <span className="lead-flow__step" style={{ ['--w' as any]: '100%' }}>
                Attention
              </span>
              <span className="lead-flow__step" style={{ ['--w' as any]: '78%' }}>
                Lead
              </span>
              <span
                className="lead-flow__step lead-flow__step--end"
                style={{ ['--w' as any]: '56%' }}
              >
                Customer
              </span>
            </div>

            <div>
              <h2 className="hcard__title hcard__title--sm">Lead Generation</h2>
              <p className="hcard__text">Attention → Lead → Customer</p>
            </div>
          </a>

          {/* Growth Card */}
          <a href="#formula" className="hcard card--yellow hero__growth">
            <svg
              className="growth-line"
              viewBox="0 0 120 80"
              aria-hidden="true"
            >
              <path d="M4 72 L34 50 L56 58 L86 26 L116 8" />
            </svg>
            <span className="growth__label">Growth</span>
            <span className="growth__arrow" aria-hidden="true">
              <ArrowUpRight width={20} height={20} strokeWidth={2.6} />
            </span>
          </a>

          {/* Websites Card */}
          <a href="#services" className="hcard hero__web">
            <div className="mini-browser" aria-hidden="true">
              <div className="mini-browser__bar">
                <i /> <i /> <i />
              </div>
              <div className="mini-browser__body">
                <span className="mb-hero" />
                <span className="mb-line" />
                <span className="mb-line mb-line--short" />
                <span className="mb-btn" />
              </div>
            </div>

            <div>
              <h2 className="hcard__title hcard__title--sm">Websites</h2>
              <p className="hcard__text">Fast, modern and built to convert.</p>
            </div>
          </a>

          {/* Social Media Card */}
          <a href="#services" className="hcard card--tint-pink hero__social">
            <div className="social-stack" aria-hidden="true">
              <span className="social-stack__post social-stack__post--1" />
              <span className="social-stack__post social-stack__post--2" />
              <span className="social-stack__post social-stack__post--3">
                <Heart className="social-stack__heart" fill="currentColor" strokeWidth={0} />
              </span>
            </div>

            <div className="hcard__row">
              <div>
                <h2 className="hcard__title hcard__title--sm">Social Media</h2>
                <p className="hcard__text">Content people actually notice.</p>
              </div>
              <span className="arrow-swap" aria-hidden="true">
                <ArrowUpRight width={18} height={18} />
              </span>
            </div>
          </a>

          {/* Automation Card */}
          <a href="#services" className="hcard card--tint-cyan hero__auto">
            <div className="auto-flow" aria-hidden="true">
              <span className="auto-flow__node">
                <Database width={18} height={18} />
              </span>
              <svg className="auto-flow__wire" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 H100" />
              </svg>
              <span className="auto-flow__node auto-flow__node--wa">
                <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c1 .587 1.761.883 2.806.883 3.182 0 5.768-2.587 5.769-5.766.001-3.182-2.585-5.766-5.769-5.766zm3.376 8.21c-.144.405-.837.774-1.17.824-.312.045-.694.066-2.036-.492-1.616-.671-2.65-2.316-2.73-2.423-.08-.108-.65-8.66-.65-1.65 0-.79.414-1.18.56-1.332.146-.153.32-.191.427-.191.107 0 .214.002.308.007.1.005.234-.038.366.279.136.326.467 1.139.508 1.222.041.083.069.18.014.288-.055.108-.083.175-.165.27-.082.096-.173.214-.247.288-.082.083-.168.174-.072.339.096.165.428.706.918 1.142.632.563 1.164.737 1.33.82.165.083.262.069.36-.042.098-.111.417-.487.528-.654.111-.166.222-.139.373-.083.151.055.955.45 1.12.533.165.083.275.125.316.194.041.07.041.405-.103.81z" />
                </svg>
              </span>
              <svg className="auto-flow__wire" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 H100" />
              </svg>
              <span className="auto-flow__node">
                <Share2 width={18} height={18} />
              </span>
            </div>

            <div>
              <h2 className="hcard__title hcard__title--sm">Automation</h2>
              <p className="hcard__text">CRM + WhatsApp + Workflows</p>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
