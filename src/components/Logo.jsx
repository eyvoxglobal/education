import React from 'react';
import { useCMS } from '../context/CMSContext';

export default function Logo({ variant = 'compact', color = '#1A1A1A', className = '' }) {
  const { siteContent } = useCMS();
  const { logoUrl, name } = siteContent.brand;

  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={name || 'Conwest'}
        className={
          variant === 'giant'
            ? `w-full max-h-24 md:max-h-36 object-contain ${className}`
            : `h-6 md:h-7 w-auto object-contain ${className}`
        }
      />
    );
  }

  const label = (name || 'CONWEST').toUpperCase();

  // Geometric wide uppercase wordmark inspired by Conwest's split-W construction
  if (label === 'CONWEST') {
    return (
      <svg
        viewBox="0 0 640 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={variant === 'giant' ? `w-full h-auto ${className}` : `h-5 md:h-6 w-auto ${className}`}
        aria-label="CONWEST"
      >
        {/* C */}
        <path
          d="M54 19C49 12 41 9 32 9C16 9 5 20 5 36C5 52 16 63 32 63C42 63 50 59 55 52L65 59C58 68 46 72 32 72C10 72 0 56 0 36C0 16 12 0 32 0C46 0 57 5 64 13L54 19Z"
          fill={color}
        />
        {/* O */}
        <path
          d="M119 0C140 0 155 15 155 36C155 57 140 72 119 72C98 72 83 57 83 36C83 15 98 0 119 0ZM119 10C104 10 94 21 94 36C94 51 104 62 119 62C134 62 144 51 144 36C144 21 134 10 119 10Z"
          fill={color}
        />
        {/* N */}
        <path
          d="M181 2H193L236 53V2H247V70H235L192 19V70H181V2Z"
          fill={color}
        />
        {/* Split-angled W */}
        <path
          d="M273 2H286L305 55L323 2H334L352 55L371 2H384L358 70H345L328.5 22L312 70H299L273 2Z"
          fill={color}
        />
        {/* E */}
        <path
          d="M409 2H466V12H420V30H461V40H420V60H468V70H409V2Z"
          fill={color}
        />
        {/* S */}
        <path
          d="M491 55C498 60 508 62 518 62C531 62 539 57 539 50C539 42 530 40 515 38C498 35 488 30 488 18C488 6 500 0 517 0C529 0 540 3 547 9L541 18C534 13 526 10 517 10C506 10 499 13 499 19C499 26 506 28 521 30C539 33 550 38 550 50C550 64 537 72 518 72C504 72 492 68 484 62L491 55Z"
          fill={color}
        />
        {/* T */}
        <path
          d="M568 2H640V12H610V70H598V12H568V2Z"
          fill={color}
        />
      </svg>
    );
  }

  return (
    <span
      style={{ color }}
      className={
        variant === 'giant'
          ? `block w-full text-center font-bold tracking-[0.22em] text-5xl sm:text-7xl md:text-8xl leading-none ${className}`
          : `font-bold tracking-[0.22em] text-base md:text-lg leading-none ${className}`
      }
    >
      {label}
    </span>
  );
}
