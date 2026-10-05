import React from 'react';
import { motion } from 'motion/react';

interface LogoProps {
  tone?: 'dark' | 'light' | 'white';
  size?: number;
  animate?: boolean;
  className?: string;
}

const BRICKS = [
  {
    fill: '#18A7E6',
    t: 'translate(40 36) rotate(38)',
    r: [-30, -17, 60, 34, 17],
    from: { x: -26, y: -30 },
  },
  {
    fill: '#E3196F',
    t: 'translate(77 70) rotate(40)',
    r: [-21, -19, 42, 38, 12],
    from: { x: 30, y: 0 },
  },
  {
    fill: '#FDB52B',
    t: 'translate(38 104) rotate(-38)',
    r: [-30, -17, 60, 34, 17],
    from: { x: -26, y: 30 },
  },
];

export const LogoMark: React.FC<{ size?: number; animate?: boolean; delay?: number }> = ({
  size = 30,
  animate = false,
  delay = 0,
}) => {
  const height = Math.round((size * 140) / 110);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 110 140"
      aria-hidden="true"
      focusable="false"
      style={{ overflow: 'visible' }}
    >
      {BRICKS.map((b, i) => (
        <motion.g
          key={i}
          initial={animate ? { opacity: 0, x: b.from.x, y: b.from.y } : false}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: delay + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
        >
          <rect
            x={b.r[0]}
            y={b.r[1]}
            width={b.r[2]}
            height={b.r[3]}
            rx={b.r[4]}
            fill={b.fill}
            transform={b.t}
          />
        </motion.g>
      ))}
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  tone = 'dark',
  size = 28,
  animate = false,
  className = '',
}) => {
  return (
    <span className={`logo logo--${tone} ${className}`}>
      <LogoMark size={size} animate={animate} />
      <motion.span
        className="logo__word"
        initial={animate ? { opacity: 0, x: -8 } : false}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        leadbricks<sup>™</sup>
      </motion.span>
    </span>
  );
};
