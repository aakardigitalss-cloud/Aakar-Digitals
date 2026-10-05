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
  const textColor = isLight ? 'text-white' : 'text-[#17111f]';

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8 sm:w-9 sm:h-9',
    lg: 'w-11 h-11 sm:w-12 sm:h-12',
  };

  const titleSizes = {
    sm: 'text-base font-black tracking-tight',
    md: 'text-lg sm:text-[1.3rem] font-black tracking-tight',
    lg: 'text-2xl sm:text-3xl font-black tracking-tight',
  };

  const subSizes = {
    sm: 'text-[9px] tracking-[0.24em]',
    md: 'text-[10px] tracking-[0.28em]',
    lg: 'text-xs tracking-[0.3em]',
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Official Aakar Geometric Symbol with LeadBricks color accents */}
      <div className={`relative ${iconSizes[size]} flex-shrink-0 transition-transform duration-300 hover:rotate-3`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Left deep facet */}
          <path
            d="M 16 82 L 48 18 L 36 18 L 8 82 Z"
            fill={isLight ? '#FFFFFF' : '#2A1245'}
          />
          {/* Central vibrant purple/accent facet */}
          <path
            d="M 48 18 L 84 82 L 68 82 L 40 32 Z"
            fill={isLight ? '#fdb52b' : '#4a2372'}
          />
          {/* Precision connecting chevron / diamond fold */}
          <path
            d="M 28 60 L 64 60 L 58 72 L 22 72 Z"
            fill="#e3196f"
          />
          {/* Inner negative space triangle cut */}
          <polygon
            points="46,38 34,60 58,60"
            fill={isLight ? '#160a27' : '#f7f4f8'}
          />
        </svg>
      </div>

      {/* Brand Typographic Lockup */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-center gap-1">
          <span className={`uppercase font-black ${textColor} ${titleSizes[size]}`} style={{ fontFamily: 'var(--font)' }}>
            AAKAR
          </span>
          <span className="brick brick--yellow w-2 h-2 rounded-xs animate-pulse inline-block" />
        </div>
        <span
          className={`font-extrabold uppercase mt-0.5 ${subSizes[size]} text-[#4a2372]`}
          style={{ letterSpacing: '0.24em' }}
        >
          DIGITAL
        </span>
        {showTagline && (
          <span className={`text-[9px] tracking-wider mt-1 font-medium ${isLight ? 'text-white/70' : 'text-[#776f85]'}`}>
            Give Your Dreams a New Form.
          </span>
        )}
      </div>
    </div>
  );
};
