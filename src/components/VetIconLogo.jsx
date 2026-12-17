import React from 'react';

export function VetIconLogo({ variant = 'default' }) {
  const isLight = variant === 'light';

  return (
    <span className={`vet-logo ${isLight ? 'vet-logo--light' : ''}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="44"
          height="44"
          rx="12"
          fill={isLight ? 'rgba(255, 255, 255, 0.14)' : '#0F766E'}
        />
        {/* Clean veterinary medical cross + gentle care arc */}
        <path
          d="M22 11C15.925 11 11 15.925 11 22C11 28.075 15.925 33 22 33C28.075 33 33 28.075 33 22"
          stroke={isLight ? '#99F6E4' : '#5EEAD4'}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect x="20" y="15.5" width="4" height="13" rx="2" fill="#FFFFFF" />
        <rect x="15.5" y="20" width="13" height="4" rx="2" fill="#FFFFFF" />
        <circle cx="32.5" cy="12.5" r="3" fill="#22C55E" />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
        <span
          style={{
            fontSize: '1.125rem',
            fontWeight: 800,
            color: isLight ? '#FFFFFF' : '#0F172A',
            letterSpacing: '-0.01em',
          }}
        >
          فيت آيكون
        </span>
        <span
          style={{
            fontSize: '0.6875rem',
            fontWeight: 700,
            color: isLight ? '#99F6E4' : '#0D9488',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          Vet Icon
        </span>
      </span>
    </span>
  );
}
