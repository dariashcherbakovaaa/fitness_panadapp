import React from 'react';

interface PandaSymbolProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'head' | 'badge' | 'full';
}

export const PandaSymbol: React.FC<PandaSymbolProps> = ({
  className = '',
  size = 'md',
  variant = 'head'
}) => {
  const sizeMap = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const dim = sizeMap[size];

  if (variant === 'badge') {
    return (
      <div className={`relative inline-flex items-center justify-center rounded-2xl bg-[#4E6354] p-1.5 shadow-xs border border-[#3F5144] ${dim} ${className}`}>
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Panda ears */}
          <circle cx="28" cy="28" r="14" fill="#2C2825" />
          <circle cx="72" cy="28" r="14" fill="#2C2825" />
          <circle cx="28" cy="28" r="8" fill="#4A433E" />
          <circle cx="72" cy="28" r="8" fill="#4A433E" />

          {/* Panda head */}
          <circle cx="50" cy="55" r="32" fill="#FFFFFF" />

          {/* Headband - Fitness style */}
          <path d="M 18 42 Q 50 36 82 42 L 82 48 Q 50 42 18 48 Z" fill="#4E6354" />
          <circle cx="50" cy="45" r="3" fill="#E0E7E2" />

          {/* Eye patches */}
          <ellipse cx="36" cy="58" rx="8" ry="10" transform="rotate(-15 36 58)" fill="#2C2825" />
          <ellipse cx="64" cy="58" rx="8" ry="10" transform="rotate(15 64 58)" fill="#2C2825" />

          {/* Eyes (white shine + pupil) */}
          <circle cx="37" cy="56" r="3" fill="#FFFFFF" />
          <circle cx="63" cy="56" r="3" fill="#FFFFFF" />
          <circle cx="37" cy="56" r="1.5" fill="#2C2825" />
          <circle cx="63" cy="56" r="1.5" fill="#2C2825" />

          {/* Nose */}
          <ellipse cx="50" cy="65" rx="5" ry="3.5" fill="#2C2825" />

          {/* Cute smile */}
          <path d="M 45 71 Q 50 74 55 71" stroke="#2C2825" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${dim} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Panda ears */}
      <circle cx="26" cy="26" r="15" fill="#2C2825" />
      <circle cx="74" cy="26" r="15" fill="#2C2825" />
      <circle cx="26" cy="26" r="8" fill="#4E6354" />
      <circle cx="74" cy="26" r="8" fill="#4E6354" />

      {/* Panda head base */}
      <circle cx="50" cy="54" r="34" fill="#FFFFFF" stroke="#E0D9CE" strokeWidth="2" />

      {/* Fitness Headband */}
      <path d="M 17 42 Q 50 35 83 42 L 83 49 Q 50 42 17 49 Z" fill="#4E6354" />
      <rect x="46" y="42" width="8" height="6" rx="2" fill="#E0E7E2" />

      {/* Eye patches */}
      <ellipse cx="35" cy="58" rx="9" ry="11" transform="rotate(-12 35 58)" fill="#2C2825" />
      <ellipse cx="65" cy="58" rx="9" ry="11" transform="rotate(12 65 58)" fill="#2C2825" />

      {/* Eye pupils + highlights */}
      <circle cx="36" cy="56" r="3.5" fill="#FFFFFF" />
      <circle cx="64" cy="56" r="3.5" fill="#FFFFFF" />
      <circle cx="36" cy="56" r="1.8" fill="#2C2825" />
      <circle cx="64" cy="56" r="1.8" fill="#2C2825" />

      {/* Nose */}
      <ellipse cx="50" cy="66" rx="5.5" ry="3.8" fill="#2C2825" />

      {/* Mouth */}
      <path d="M 44 73 Q 50 77 56 73" stroke="#2C2825" strokeWidth="2.8" strokeLinecap="round" />

      {/* Cute blush spots */}
      <circle cx="26" cy="66" r="5" fill="#F0ECE6" opacity="0.8" />
      <circle cx="74" cy="66" r="5" fill="#F0ECE6" opacity="0.8" />
    </svg>
  );
};
