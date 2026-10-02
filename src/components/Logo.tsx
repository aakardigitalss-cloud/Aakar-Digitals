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
    md: 'w-8 h-8 sm:w-10 sm:h-10',
    lg: 'w-11 h-11 sm:w-12 sm:h-12',
  };

  const titleSizes = {
    sm: 'text-base font-extrabold tracking-tight',
    md: 'text-lg sm:text-[1.3rem] font-extrabold tracking-tight',
    lg: 'text-2xl sm:text-3xl font-extrabold tracking-tight',
  };

  const subSizes = {
    sm: 'text-[9px] tracking-[0.28em]',
    md: 'text-[10px] sm:text-[11px] tracking-[0.32em]',
    lg: 'text-xs tracking-[0.35em]',
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Official Aakar Geometric Symbol (as shown in reference image) */}
      <div className={`relative ${iconSizes[size]} flex-shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Left charcoal facet */}
          <path
            d="M 16 82 L 48 18 L 36 18 L 8 82 Z"
            fill={isLight ? '#FFFFFF' : '#111111'}
          />
          {/* Central dynamic orange angled facet */}
          <path
            d="M 48 18 L 84 82 L 68 82 L 40 32 Z"
            fill="#FF5A1F"
          />
          {/* Precision connecting chevron / diamond fold */}
          <path
            d="M 28 60 L 64 60 L 58 72 L 22 72 Z"
            fill="#FF5A1F"
          />
          {/* Inner negative space triangle cut */}
          <polygon
            points="46,38 34,60 58,60"
            fill={isLight ? '#111111' : '#FAF9F6'}
          />
        </svg>
      </div>

      {/* Brand Typographic Lockup */}
      <div className="flex flex-col justify-center leading-none">
        <span className={`font-sans uppercase ${textColor} ${titleSizes[size]}`}>
          AAKAR
        </span>
        <span className={`font-bold font-sans uppercase text-[#FF5A1F] mt-0.5 ${subSizes[size]}`}>
          DIGITAL
        </span>
        {showTagline && (
          <span className={`text-[9px] tracking-wider mt-1 font-medium ${subColor}`}>
            Give Your Dreams a New Form.
          </span>
        )}
      </div>
    </div>
  );
};
