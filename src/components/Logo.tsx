import React from 'react';
import { BRAND_DATA } from '../data/content';

interface LogoProps {
  variant?: 'dark' | 'light' | 'white';
  showTagline?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  className = '',
  size = 'md',
}) => {
  const heights = {
    sm: 'h-8',
    md: 'h-10 sm:h-11',
    lg: 'h-12 sm:h-14',
  };

  const isLight = variant === 'light' || variant === 'white';
  const logoSrc = isLight
    ? '/Ivory and Orange AAKAR Digital Logo.png'
    : '/AAKAR Digital Logo with Dynamic A Icon (1).png';

  return (
    <div className={`inline-flex items-center bg-transparent ${className}`}>
      <img
        src={logoSrc}
        alt={BRAND_DATA.name}
        className={`${heights[size]} w-auto object-contain block`}
        loading="lazy"
      />
    </div>
  );
};
