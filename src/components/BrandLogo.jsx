import React from 'react';

export const BrandLogo = ({ id, name, style = {} }) => {
  // Ultra-crisp vector SVG brand marks for ALL 20 Indian luxury developers
  switch (id) {
    case 'dlf':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="10" fill="#D90429"/>
            <path d="M25 25 H55 C70 25 70 50 55 50 H25 V25 Z" fill="#FFF"/>
            <path d="M25 50 H75 V75 H25 V50 Z" fill="#FFF" opacity="0.85"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: '1.1rem', letterSpacing: '0.05em', color: '#D90429' }}>
            DLF
          </span>
        </div>
      );

    case 'lodha':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <path d="M10 80 L50 20 L90 80 Z" stroke="#B8860B" strokeWidth="8"/>
            <line x1="30" y1="55" x2="70" y2="55" stroke="#B8860B" strokeWidth="8"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '0.12em', color: '#1A1A1A' }}>
            LODHA
          </span>
        </div>
      );

    case 'godrej':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="45" stroke="#006D77" strokeWidth="10"/>
            <path d="M30 65 C40 30 70 30 80 40 C70 70 40 70 30 65 Z" fill="#83C5BE"/>
          </svg>
          <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 700, fontSize: '1.15rem', color: '#006D77' }}>
            Godrej
          </span>
        </div>
      );

    case 'prestige':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="42" stroke="#8B0000" strokeWidth="8"/>
            <path d="M35 30 H60 C72 30 72 55 60 55 H35 V75" stroke="#8B0000" strokeWidth="10" strokeLinecap="square"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '0.05em', color: '#8B0000' }}>
            PRESTIGE
          </span>
        </div>
      );

    case 'sobha':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <polygon points="50,10 90,85 10,85" fill="#B22222"/>
            <circle cx="50" cy="55" r="15" fill="#FFF"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.05rem', letterSpacing: '0.12em', color: '#B22222' }}>
            SOBHA
          </span>
        </div>
      );

    case 'brigade':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="20" height="20" viewBox="0 0 100 100" fill="none">
            <rect x="10" y="10" width="80" height="80" fill="#1D3557"/>
            <rect x="30" y="30" width="40" height="40" fill="#E63946"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: '1rem', letterSpacing: '0.08em', color: '#1D3557' }}>
            BRIGADE
          </span>
        </div>
      );

    case 'hiranandani':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <path d="M20 90 V20 H40 V90 M60 90 V20 H80 V90 M10 40 H90" stroke="#1B263B" strokeWidth="8"/>
          </svg>
          <span style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: '1.05rem', color: '#1B263B' }}>
            HIRANANDANI
          </span>
        </div>
      );

    case 'oberoi':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <polygon points="50,5 95,27 95,73 50,95 5,73 5,27" stroke="#C1121F" strokeWidth="8" fill="none"/>
            <circle cx="50" cy="50" r="15" fill="#C1121F"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', letterSpacing: '0.05em', color: '#C1121F' }}>
            OBEROI REALTY
          </span>
        </div>
      );

    case 'puravankara':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <path d="M10 90 L50 10 L90 90 L70 90 L50 40 L30 90 Z" fill="#1D3557"/>
            <path d="M35 90 L50 60 L65 90 Z" fill="#457B9D"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.01em', color: '#111' }}>
            PURAVANKARA
          </span>
        </div>
      );

    case 'kraheja':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="10" fill="#2A9D8F"/>
            <path d="M25 20 V80 M25 50 L75 20 M25 50 L75 80" stroke="#FFF" strokeWidth="14" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: 'Georgia, serif', fontWeight: 800, fontSize: '1rem', letterSpacing: '0.05em', color: '#2A9D8F' }}>
            K RAHEJA CORP
          </span>
        </div>
      );

    case 'tata':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="24" height="18" viewBox="0 0 120 80" fill="none">
            <ellipse cx="60" cy="40" rx="55" ry="35" stroke="#0A4D68" strokeWidth="9"/>
            <path d="M35 25 H85 M60 25 V60" stroke="#0A4D68" strokeWidth="9" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: '1rem', letterSpacing: '0.1em', color: '#0A4D68' }}>
            TATA HOUSING
          </span>
        </div>
      );

    case 'mahindra':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <path d="M15 80 L50 20 L85 80" stroke="#E63946" strokeWidth="12" strokeLinecap="square"/>
            <path d="M35 80 L50 50 L65 80" stroke="#E63946" strokeWidth="8"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: '0.95rem', letterSpacing: '0.05em', color: '#E63946' }}>
            MAHINDRA
          </span>
        </div>
      );

    case 'shapoorji':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <circle cx="38" cy="50" r="28" stroke="#1D3557" strokeWidth="8"/>
            <circle cx="62" cy="50" r="28" stroke="#457B9D" strokeWidth="8"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.04em', color: '#1D3557' }}>
            SHAPOORJI PALLONJI
          </span>
        </div>
      );

    case 'piramal':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <polygon points="50,15 85,80 15,80" fill="#D4AF37"/>
            <polygon points="50,35 70,72 30,72" fill="#FFF"/>
          </svg>
          <span style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.06em', color: '#B8860B' }}>
            PIRAMAL REALTY
          </span>
        </div>
      );

    case 'lt':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="8" fill="#0077B6"/>
            <path d="M25 25 V75 H75 M50 25 V75" stroke="#FFF" strokeWidth="12" strokeLinecap="square"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 900, fontSize: '1rem', letterSpacing: '0.05em', color: '#0077B6' }}>
            L&T REALTY
          </span>
        </div>
      );

    case 'rustomjee':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <path d="M20 85 V15 H55 C70 15 70 50 55 50 H20 M50 50 L80 85" stroke="#F4A261" strokeWidth="12" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', letterSpacing: '0.05em', color: '#264653' }}>
            RUSTOMJEE
          </span>
        </div>
      );

    case 'kalpataru':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="35" r="25" fill="#2A9D8F"/>
            <circle cx="30" cy="55" r="20" fill="#2A9D8F"/>
            <circle cx="70" cy="55" r="20" fill="#2A9D8F"/>
            <rect x="44" y="60" width="12" height="30" fill="#264653"/>
          </svg>
          <span style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em', color: '#2A9D8F' }}>
            KALPATARU
          </span>
        </div>
      );

    case 'wadhwa':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <path d="M15 20 L35 80 L50 40 L65 80 L85 20" stroke="#E76F51" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', letterSpacing: '0.05em', color: '#264653' }}>
            WADHWA GROUP
          </span>
        </div>
      );

    case 'sattva':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <path d="M80 25 C50 10 20 40 50 50 C80 60 50 90 20 75" stroke="#E9C46A" strokeWidth="12" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: '0.95rem', letterSpacing: '0.04em', color: '#2A9D8F' }}>
            SALARPURIA SATTVA
          </span>
        </div>
      );

    case 'adani':
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
            <path d="M20 80 L50 20 L80 80" stroke="#0077B6" strokeWidth="12" strokeLinecap="round"/>
            <line x1="30" y1="55" x2="70" y2="55" stroke="#0077B6" strokeWidth="8"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, fontSize: '1.05rem', color: '#0077B6', letterSpacing: '0.02em' }}>
            ADANI REALTY
          </span>
        </div>
      );

    default:
      return (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', ...style }}>
          <svg width="20" height="20" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="10" fill="#333"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.05em', color: '#111', textTransform: 'uppercase' }}>
            {name}
          </span>
        </div>
      );
  }
};
