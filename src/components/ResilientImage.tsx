import React, { useState } from 'react';
import type { Faculty } from '../types/university';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#0B1C36] via-[#122A4E] to-[#1A3B6B] flex flex-col items-center justify-center p-6 text-center select-none"
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 80 80" className="w-12 h-12 mb-3 opacity-80" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="60" height="60" stroke="#C49A2C" strokeWidth="1.2" />
          <path d="M20 55V30L40 18L60 30V55H20Z" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M32 55V40H48V55" stroke="#C49A2C" strokeWidth="1.5" />
        </svg>
        <span className="text-xs font-medium tracking-wider text-slate-200 max-w-[220px] leading-snug">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

export const FacultyArchitecturalVisual: React.FC<{
  motif: Faculty['svgMotif'];
  title: string;
}> = ({ motif, title }) => {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#09172E] via-[#102546] to-[#183562] overflow-hidden flex items-center justify-center p-6">
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full opacity-90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label={title}
      >
        <defs>
          <pattern id={`grid-${motif}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${motif})`} />
        {motif === 'telecom' ? (
          <>
            <circle cx="200" cy="150" r="95" stroke="rgba(196,154,44,0.35)" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="200" cy="150" r="62" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
            <circle cx="200" cy="150" r="28" stroke="#C49A2C" strokeWidth="1.8" />
            <path d="M200 40V260M90 150H310" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <path d="M135 90L200 150L265 90M135 210L200 150L265 210" stroke="#C49A2C" strokeWidth="1.4" />
            <circle cx="135" cy="90" r="5" fill="#FFFFFF" />
            <circle cx="265" cy="90" r="5" fill="#FFFFFF" />
            <circle cx="135" cy="210" r="5" fill="#FFFFFF" />
            <circle cx="265" cy="210" r="5" fill="#FFFFFF" />
            <circle cx="200" cy="150" r="6" fill="#C49A2C" />
          </>
        ) : (
          <>
            <path d="M70 225H330" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <rect x="105" y="145" width="38" height="80" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" />
            <rect x="160" y="110" width="38" height="115" stroke="#C49A2C" strokeWidth="1.6" />
            <rect x="215" y="80" width="38" height="145" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
            <rect x="270" y="60" width="38" height="165" stroke="#C49A2C" strokeWidth="1.8" />
            <path d="M95 160L179 112L234 92L289 56" stroke="#FFFFFF" strokeWidth="1.6" strokeDasharray="5 4" />
            <circle cx="289" cy="56" r="4.5" fill="#C49A2C" />
          </>
        )}
      </svg>
    </div>
  );
};
