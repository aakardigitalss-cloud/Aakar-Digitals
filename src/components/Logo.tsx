import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light' | 'white';
  showTagline?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  showTagline = false,
  className = '',
  size = 'md',
}) => {
  const isLight = variant === 'light' || variant === 'white';
  const textColor = isLight ? 'text-white' : 'text-[#111111]';
  const subColor = isLight ? 'text-zinc-300' : 'text-[#6B6B6B]';

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const titleSizes = {
    sm: 'text-lg tracking-[0.18em]',
    md: 'text-xl tracking-[0.22em]',
    lg: 'text-2xl md:text-3xl tracking-[0.25em]',
  };

  const subSizes = {
    sm: 'text-[9px] tracking-[0.25em]',
    md: 'text-[10px] tracking-[0.3em]',
    lg: 'text-xs tracking-[0.35em]',
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Precision Geometric Aakar 'A' Emblem */}
      <div className={`relative ${iconSizes[size]} flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          <defs>
            <linearGradient id="aakarOrangeGrad" x1="10%" y1="90%" x2="90%" y2="10%">
              <stop offset="0%" stopColor="#E03E00" />
              <stop offset="50%" stopColor="#FF5A1F" />
              <stop offset="100%" stopColor="#FFA043" />
            </linearGradient>
            <linearGradient id="aakarDarkGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={isLight ? '#E4E4E7' : '#111111'} />
              <stop offset="100%" stopColor={isLight ? '#A1A1AA' : '#27272A'} />
            </linearGradient>
          </defs>

          {/* Left Dark Leg of 'A' */}
          <path
            d="M 14 84 L 46 22 L 56 38 L 29 84 Z"
            fill="url(#aakarDarkGrad)"
          />

          {/* Right Dynamic Orange Wing of 'A' */}
          <path
            d="M 46 20 L 78 72 L 67 84 L 38 34 Z"
            fill="url(#aakarOrangeGrad)"
          />

          {/* Dynamic Crossbar Bridge */}
          <path
            d="M 26 62 L 64 54 L 72 63 L 23 71 Z"
            fill="url(#aakarOrangeGrad)"
            opacity="0.95"
          />

          {/* Digital Pixel Acceleration Accent Blocks */}
          <rect x="73" y="24" width="6" height="6" rx="1" fill="#FF5A1F" />
          <rect x="81" y="28" width="5" height="5" rx="1" fill="#FFA043" />
          <rect x="76" y="33" width="5" height="5" rx="1" fill="#FF5A1F" />
          <rect x="84" y="36" width="4" height="4" rx="1" fill="#FFA043" />
        </svg>
      </div>

      {/* Brand Typographic Lockup */}
      <div className="flex flex-col">
        <div className={`font-black font-sans leading-none uppercase ${textColor} ${titleSizes[size]}`}>
          AAKAR
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className={`h-[1px] w-2.5 ${isLight ? 'bg-zinc-600' : 'bg-zinc-300'}`} />
          <span className={`font-semibold uppercase text-[#FF5A1F] ${subSizes[size]}`}>
            DIGITAL
          </span>
          <span className={`h-[1px] w-2.5 ${isLight ? 'bg-zinc-600' : 'bg-zinc-300'}`} />
        </div>
        {showTagline && (
          <span className={`text-[8.5px] uppercase tracking-widest mt-1 font-medium ${subColor}`}>
            Give Your Dreams a New Form.
          </span>
        )}
      </div>
    </div>
  );
};
