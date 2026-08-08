import React from 'react';

export const CrownLogo = ({ size = 'medium', dark = false, style = {} }) => {
  // Sizes: small, medium, large
  const dimensions = {
    small: { mark: 22, font: '1.25rem' },
    medium: { mark: 28, font: '1.5rem' },
    large: { mark: 44, font: '2.25rem' }
  }[size] || { mark: 28, font: '1.5rem' };

  const textColor = dark ? '#FFFFFF' : 'var(--text-primary)';
  const goldColor = '#D4AF37';

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', ...style }}>
      {/* Bespoke Geometric Crown Architect Mark */}
      <svg width={dimensions.mark} height={dimensions.mark} viewBox="0 0 100 100" fill="none">
        <path d="M10 75 L25 35 L50 60 L75 35 L90 75 Z" fill={goldColor} />
        <path d="M10 75 H90 V85 H10 Z" fill={dark ? '#FFF' : '#111'} />
        <polygon points="50,15 58,28 42,28" fill={goldColor} />
        <circle cx="25" cy="30" r="4" fill={goldColor} />
        <circle cx="75" cy="30" r="4" fill={goldColor} />
      </svg>

      <span style={{ 
        fontFamily: 'var(--font-display)', 
        fontWeight: 700, 
        fontSize: dimensions.font, 
        color: textColor, 
        letterSpacing: '-0.02em',
        lineHeight: 1
      }}>
        Aurum Estates.
      </span>
    </div>
  );
};
