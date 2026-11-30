import React from 'react';

interface UniversityLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const UniversityLogo: React.FC<UniversityLogoProps> = ({
  className = 'h-9 w-9',
  variant = 'dark',
}) => {
  const strokeMain = variant === 'light' ? '#FFFFFF' : '#0B1C36';
  const accentGold = '#C49A2C';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 3L42 10V23C42 33.8 34.4 42.3 24 45C13.6 42.3 6 33.8 6 23V10L24 3Z"
        stroke={strokeMain}
        strokeWidth="2"
      />
      <path
        d="M24 7.5L37.5 12.8V23C37.5 31.3 31.7 38 24 40.4C16.3 38 10.5 31.3 10.5 23V12.8L24 7.5Z"
        stroke={accentGold}
        strokeWidth="1.25"
      />
      <path
        d="M17 19H31M24 19V34"
        stroke={strokeMain}
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <circle cx="24" cy="14" r="2.2" fill={accentGold} />
      <path
        d="M17 28L24 34L31 28"
        stroke={accentGold}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
