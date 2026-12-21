import React, { useEffect, useId, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  AnimatePresence,
} from 'motion/react';
import { Check, Search, X } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 01. TOGGLE SQUASH — Knob stretches horizontally as it slides, snaps round  */
/* -------------------------------------------------------------------------- */
interface ToggleSquashProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  leftLabel: string;
  rightLabel: string;
  ariaLabel?: string;
}

export const ToggleSquash: React.FC<ToggleSquashProps> = ({
  checked,
  onChange,
  leftLabel,
  rightLabel,
  ariaLabel = 'Toggle option',
}) => {
  const [stretching, setStretching] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleToggle = () => {
    setStretching(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStretching(false), 240);
    onChange(!checked);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <button
        type="button"
        onClick={() => checked && handleToggle()}
        className={`text-xs font-bold tracking-wide transition-colors cursor-pointer ${
          !checked ? 'text-[#4a2372]' : 'text-[#776f85] hover:text-[#17111f]'
        }`}
      >
        {leftLabel}
      </button>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        onClick={handleToggle}
        className={`relative w-16 h-9 rounded-full p-1 transition-colors duration-300 cursor-pointer border shadow-inner flex items-center ${
          checked
            ? 'bg-[#4a2372] border-[#4a2372]'
            : 'bg-white border-[#4a2372]/20'
        }`}
      >
        <motion.span
          layout
          animate={{
            x: checked ? 28 : 0,
            scaleX: stretching ? 1.42 : 1,
            scaleY: stretching ? 0.78 : 1,
          }}
          transition={{
            x: { type: 'spring', stiffness: 520, damping: 32 },
            scaleX: { duration: 0.16, ease: 'easeOut' },
            scaleY: { duration: 0.16, ease: 'easeOut' },
          }}
          style={{
            originX: checked ? 0.2 : 0.8,
          }}
          className={`w-7 h-7 rounded-full shadow-md block ${
            checked ? 'bg-[#fdb52b]' : 'bg-[#4a2372]'
          }`}
        />
      </button>

      <button
        type="button"
        onClick={() => !checked && handleToggle()}
        className={`text-xs font-bold tracking-wide transition-colors cursor-pointer ${
          checked ? 'text-[#4a2372]' : 'text-[#776f85] hover:text-[#17111f]'
        }`}
      >
        {rightLabel}
      </button>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 02. HOLD TO CONFIRM — Fills progressively, drains right back if released   */
/* -------------------------------------------------------------------------- */
interface HoldToConfirmButtonProps {
  onConfirm: () => void;
  label: string;
  holdingLabel?: string;
  durationMs?: number;
  className?: string;
  icon?: React.ReactNode;
}

export const HoldToConfirmButton: React.FC<HoldToConfirmButtonProps> = ({
  onConfirm,
  label,
  holdingLabel = 'Keep holding...',
  durationMs = 950,
  className = '',
  icon,
}) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef(0);
  const confirmedRef = useRef(false);

  const stopRaf = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const animateDrain = () => {
    stopRaf();
    let last = performance.now();
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      const next = Math.max(0, progressRef.current - dt / (durationMs * 0.45));
      progressRef.current = next;
      setProgress(next);
      if (next > 0) {
        rafRef.current = requestAnimationFrame(step);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const startHold = () => {
    confirmedRef.current = false;
    setIsHolding(true);
    stopRaf();
    let last = performance.now();
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      const next = Math.min(1, progressRef.current + dt / durationMs);
      progressRef.current = next;
      setProgress(next);
      if (next >= 1) {
        confirmedRef.current = true;
        setIsHolding(false);
        progressRef.current = 0;
        setProgress(0);
        onConfirm();
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const cancelHold = () => {
    if (confirmedRef.current) return;
    setIsHolding(false);
    if (progressRef.current > 0) {
      animateDrain();
    }
  };

  useEffect(() => {
    return () => stopRaf();
  }, []);

  return (
    <button
      type="button"
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          cancelHold();
        }
      }}
      className={`relative overflow-hidden select-none touch-none inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold border border-[#e3196f]/25 bg-white/80 text-[#463f52] hover:border-[#e3196f]/50 transition-colors cursor-pointer ${className}`}
      title="Press and hold to confirm"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 bg-[#e3196f] pointer-events-none"
        style={{
          width: `${progress * 100}%`,
          transition: isHolding ? 'none' : 'width 120ms ease-out',
        }}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-1.5 transition-colors ${
          progress > 0.45 ? 'text-white' : 'text-[#463f52]'
        }`}
      >
        {icon}
        <span>{isHolding ? holdingLabel : label}</span>
      </span>
    </button>
  );
};

/* -------------------------------------------------------------------------- */
/* 03. MAGNETIC BUTTON — Outer leans toward cursor, label leans even further  */
/* -------------------------------------------------------------------------- */
interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  labelMultiplier?: number;
  children: React.ReactNode;
}

export const useMagneticMotion = (strength = 10, labelMultiplier = 1.45) => {
  const ref = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springCfg = { stiffness: 320, damping: 22, mass: 0.4 };
  const btnX = useSpring(rawX, springCfg);
  const btnY = useSpring(rawY, springCfg);
  const innerX = useTransform(btnX, (v) => v * (labelMultiplier - 1));
  const innerY = useTransform(btnY, (v) => v * (labelMultiplier - 1));

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(Math.max(-1, Math.min(1, relX)) * strength);
    rawY.set(Math.max(-1, Math.min(1, relY)) * strength * 0.75);
  };

  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return { ref, btnX, btnY, innerX, innerY, onPointerMove, onPointerLeave };
};

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  strength = 10,
  labelMultiplier = 1.45,
  className = '',
  children,
  onClick,
  ...rest
}) => {
  const { ref, btnX, btnY, innerX, innerY, onPointerMove, onPointerLeave } =
    useMagneticMotion(strength, labelMultiplier);

  return (
    <motion.button
      ref={ref}
      data-magnetic-managed="true"
      style={{ x: btnX, y: btnY }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={className}
      {...(rest as any)}
    >
      <motion.span
        style={{ x: innerX, y: innerY }}
        className="inline-flex items-center justify-center gap-2 w-full"
      >
        {children}
      </motion.span>
    </motion.button>
  );
};

/* -------------------------------------------------------------------------- */
/* 04. TAB PILL GLIDE — Front edge moves first, back catches up               */
/* -------------------------------------------------------------------------- */
interface TabPillGlideProps {
  layoutId: string;
  className?: string;
  direction?: number;
}

export const TabPillGlide: React.FC<TabPillGlideProps> = ({
  layoutId,
  className = '',
}) => {
  return (
    <motion.span
      layoutId={layoutId}
      data-magnetic-ignore="true"
      aria-hidden="true"
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 30,
        mass: 0.85,
      }}
      className={className}
    />
  );
};

/* -------------------------------------------------------------------------- */
/* 05. SKELETON HANDOFF — Shimmer sweep itself reveals the real content       */
/* -------------------------------------------------------------------------- */
interface SkeletonHandoffProps {
  triggerKey: string | number;
  children: React.ReactNode;
  className?: string;
}

export const SkeletonHandoff: React.FC<SkeletonHandoffProps> = ({
  triggerKey,
  children,
  className = '',
}) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={triggerKey}
          initial={{ opacity: 0.45, clipPath: 'inset(0 18% 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          exit={{ opacity: 0.35 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {children}
          {/* Luminous Shimmer Beam Sweeping Across */}
          <motion.span
            aria-hidden="true"
            initial={{ x: '-65%', opacity: 0.85 }}
            animate={{ x: '165%', opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent z-20"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 06. BUTTON TO PROGRESS — Morphs into progress bar, fills 100%, settles     */
/* -------------------------------------------------------------------------- */
interface ButtonToProgressProps {
  idleLabel: string;
  doneLabel?: string;
  icon?: React.ReactNode;
  onTrigger: () => boolean; // Return true if valid and should run progress sequence
  onComplete: () => void;
  className?: string;
  type?: 'button' | 'submit';
}

export const ButtonToProgress: React.FC<ButtonToProgressProps> = ({
  idleLabel,
  doneLabel = 'Sent',
  icon,
  onTrigger,
  onComplete,
  className = '',
  type = 'submit',
}) => {
  const [phase, setPhase] = useState<'idle' | 'loading' | 'done'>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (phase !== 'idle') {
      e.preventDefault();
      return;
    }
    if (type === 'button') {
      const ok = onTrigger();
      if (!ok) return;
      runSequence();
    }
  };

  const runSequence = () => {
    setPhase('loading');
    const t1 = window.setTimeout(() => {
      setPhase('done');
    }, 850);
    const t2 = window.setTimeout(() => {
      onComplete();
      setPhase('idle');
    }, 1450);
    timersRef.current.push(t1, t2);
  };

  // Expose imperative trigger via parent form submit by letting submit call onTrigger
  return (
    <motion.button
      type={type}
      onClick={(e) => {
        if (phase !== 'idle') {
          e.preventDefault();
          return;
        }
        if (type === 'submit') {
          e.preventDefault();
          const ok = onTrigger();
          if (ok) runSequence();
        } else {
          handleClick(e);
        }
      }}
      layout
      animate={{
        minWidth: phase === 'loading' ? 210 : undefined,
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className={`relative overflow-hidden ${className}`}
      disabled={phase !== 'idle'}
    >
      {phase === 'idle' && (
        <span className="inline-flex items-center justify-center gap-2">
          <span>{idleLabel}</span>
          {icon}
        </span>
      )}

      {phase === 'loading' && (
        <div className="w-full flex items-center justify-center gap-2.5 py-0.5">
          <div className="relative w-32 h-2 rounded-full bg-white/25 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-[#fdb52b]"
            />
          </div>
          <span className="text-[11px] font-mono font-bold text-[#fdb52b]">100%</span>
        </div>
      )}

      {phase === 'done' && (
        <motion.span
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center justify-center gap-1.5 text-[#fdb52b]"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          <span>{doneLabel}</span>
        </motion.span>
      )}
    </motion.button>
  );
};

/* -------------------------------------------------------------------------- */
/* 08. SEARCH EXPAND — Icon unrolls into live input field, slides back clean  */
/* -------------------------------------------------------------------------- */
interface SearchExpandProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export const SearchExpand: React.FC<SearchExpandProps> = ({
  value,
  onChange,
  placeholder = 'Search questions...',
}) => {
  const [expanded, setExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setExpanded(true);
        window.setTimeout(() => inputRef.current?.focus(), 80);
      } else if (e.key === 'Escape' && expanded && !value) {
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded, value]);

  const openSearch = () => {
    setExpanded(true);
    window.setTimeout(() => inputRef.current?.focus(), 90);
  };

  const closeSearch = () => {
    onChange('');
    setExpanded(false);
  };

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={`inline-flex items-center rounded-full border shadow-2xs transition-colors ${
        expanded
          ? 'bg-white border-[#4a2372]/35 px-3.5 py-2 w-full sm:w-80'
          : 'bg-white/90 border-[#4a2372]/20 hover:border-[#4a2372]/45 px-3.5 py-2 cursor-pointer'
      }`}
      onClick={!expanded ? openSearch : undefined}
    >
      <Search className="w-4 h-4 text-[#4a2372] flex-shrink-0" />

      <AnimatePresence mode="wait">
        {expanded ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '100%' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.22 }}
            className="flex items-center gap-2 ml-2.5 flex-1 min-w-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-xs sm:text-sm font-medium text-[#17111f] placeholder:text-[#776f85] focus:outline-none"
              aria-label={placeholder}
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeSearch();
              }}
              className="w-5 h-5 rounded-full bg-[#4a2372]/10 hover:bg-[#4a2372]/20 text-[#4a2372] grid place-items-center flex-shrink-0 cursor-pointer"
              aria-label="Clear and close search"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="trigger"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 ml-2"
          >
            <span className="text-xs font-bold text-[#463f52]">Search FAQs</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono font-bold rounded bg-[#4a2372]/10 text-[#4a2372]">
              ⌘K
            </kbd>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* -------------------------------------------------------------------------- */
/* 09. VELOCITY TILT SLIDER — Value bubble swings proportionally to drag speed*/
/* -------------------------------------------------------------------------- */
interface VelocityTiltSliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
  formatLabel: (val: number) => string;
}

export const VelocityTiltSlider: React.FC<VelocityTiltSliderProps> = ({
  value,
  min,
  max,
  step = 1,
  onChange,
  formatLabel,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const pct = ((value - min) / (max - min)) * 100;
  const pctMotion = useMotionValue(pct);

  useEffect(() => {
    pctMotion.set(pct);
  }, [pct, pctMotion]);

  const velocity = useVelocity(pctMotion);
  const rawTilt = useTransform(velocity, [-260, 0, 260], [-18, 0, 18]);
  const smoothTilt = useSpring(rawTilt, { stiffness: 260, damping: 18, mass: 0.5 });

  const updateFromClientX = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const raw = min + ratio * (max - min);
    const stepped = Math.round(raw / step) * step;
    onChange(Math.max(min, Math.min(max, stepped)));
  };

  return (
    <div className="pt-9 pb-2 select-none">
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative h-3 rounded-full bg-[#4a2372]/12 border border-[#4a2372]/15 cursor-pointer touch-none"
      >
        {/* Filled Progress Track */}
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#4a2372] to-[#e3196f]"
          style={{ width: `${pct}%` }}
        />

        {/* Thumb + Velocity-Tilted Floating Bubble */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
          style={{ left: `${pct}%` }}
        >
          <motion.div
            style={{
              rotate: smoothTilt,
              originX: 0.5,
              originY: 1,
            }}
            animate={{
              scale: dragging ? 1.07 : 1,
              y: dragging ? -3 : 0,
            }}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-full bg-[#17111f] text-white text-[11px] font-mono font-bold shadow-md border border-white/15 pointer-events-none"
          >
            {formatLabel(value)}
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#17111f]" />
          </motion.div>

          <span
            className={`block w-5 h-5 rounded-full bg-white border-2 border-[#4a2372] shadow-md transition-transform ${
              dragging ? 'scale-115 ring-4 ring-[#fdb52b]/40' : ''
            }`}
          />
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 10. LIQUID HEART — Fills like glass from bottom, sloshes, settles solid    */
/* -------------------------------------------------------------------------- */
interface LiquidHeartButtonProps {
  liked: boolean;
  onToggle: () => void;
  ariaLabel?: string;
}

export const LiquidHeartButton: React.FC<LiquidHeartButtonProps> = ({
  liked,
  onToggle,
  ariaLabel = 'Appreciate project',
}) => {
  const clipId = useId();

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={liked}
      aria-label={ariaLabel}
      className="p-2.5 rounded-full bg-white/90 hover:bg-white shadow-md transition-transform active:scale-90 cursor-pointer grid place-items-center"
      title={liked ? 'Saved to favorites' : 'Like project'}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </clipPath>
        </defs>

        {/* Liquid fill & slosh clipped cleanly inside heart shape */}
        <g clipPath={`url(#${clipId})`}>
          <motion.g
            initial={false}
            animate={{
              y: liked ? 0 : 24,
              x: liked ? [0, -5, 4, -2, 0] : 0,
            }}
            transition={{
              y: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              x: { duration: 0.75, ease: 'easeInOut' },
            }}
          >
            <path
              d="M-12 2 Q-6 -1 0 2 T12 2 T24 2 T36 2 V28 H-12 Z"
              fill="#e3196f"
            />
          </motion.g>
        </g>

        {/* Crisp heart outline */}
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="none"
          stroke={liked ? '#e3196f' : '#17111f'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
};

/* -------------------------------------------------------------------------- */
/* GLOBAL MAGNETIC BUTTONS — Applies dual-layer cursor lean to all buttons    */
/* -------------------------------------------------------------------------- */
export const GlobalMagneticButtons: React.FC = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const MAGNETIC_SELECTOR =
      'button, a.btn, a[aria-label="Chat with Aakar Digital on WhatsApp"], footer a[aria-label^="Aakar Digital on "]';

    let activeBtn: HTMLElement | null = null;
    const baseTransitionMap = new WeakMap<HTMLElement, string>();

    const ensureTranslateTransition = (el: HTMLElement, durationMs: number) => {
      if (!baseTransitionMap.has(el)) {
        const inline = el.style.transition;
        const computed = window.getComputedStyle(el).transition;
        const raw = inline || (computed && computed !== 'all 0s ease 0s' && computed !== 'none' ? computed : '');
        baseTransitionMap.set(el, raw);
      }
      const base = baseTransitionMap.get(el) || '';
      const translateRule = `translate ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      el.style.transition = base ? `${base}, ${translateRule}` : translateRule;
    };

    const getMagneticChildren = (btn: HTMLElement): HTMLElement[] => {
      return Array.from(btn.children).filter(
        (child): child is HTMLElement =>
          child instanceof HTMLElement && child.dataset.magneticIgnore !== 'true'
      );
    };

    const resetButton = (btn: HTMLElement | null) => {
      if (!btn) return;
      ensureTranslateTransition(btn, 360);
      btn.style.translate = '0px 0px';
      for (const child of getMagneticChildren(btn)) {
        ensureTranslateTransition(child, 360);
        child.style.translate = '0px 0px';
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const target = e.target as HTMLElement | null;
      const candidate = target?.closest<HTMLElement>(MAGNETIC_SELECTOR) || null;

      const btn =
        candidate &&
        !candidate.hasAttribute('disabled') &&
        candidate.dataset.magneticManaged !== 'true' &&
        candidate.getAttribute('role') !== 'switch'
          ? candidate
          : null;

      if (activeBtn && activeBtn !== btn) {
        resetButton(activeBtn);
      }

      activeBtn = btn;
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
      const relY = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));

      const maxX = Math.min(8, Math.max(4, rect.width * 0.04));
      const maxY = Math.min(6, Math.max(3.5, rect.height * 0.14));

      const tx = relX * maxX;
      const ty = relY * maxY;

      ensureTranslateTransition(btn, 140);
      btn.style.translate = `${tx.toFixed(2)}px ${ty.toFixed(2)}px`;

      for (const child of getMagneticChildren(btn)) {
        ensureTranslateTransition(child, 140);
        child.style.translate = `${(tx * 0.45).toFixed(2)}px ${(ty * 0.45).toFixed(2)}px`;
      }
    };

    const handlePointerLeaveWindow = () => {
      if (activeBtn) {
        resetButton(activeBtn);
        activeBtn = null;
      }
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeaveWindow);
    window.addEventListener('blur', handlePointerLeaveWindow);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeaveWindow);
      window.removeEventListener('blur', handlePointerLeaveWindow);
      if (activeBtn) resetButton(activeBtn);
    };
  }, []);

  return null;
};
