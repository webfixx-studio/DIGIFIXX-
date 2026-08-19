import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import defaultLogoAsset from '../assets/digifixx-logo.jpg';

interface BrandLogoProps {
  variant?: 'default' | 'compact' | 'hero' | 'minimal' | 'emblem';
  className?: string;
  onClick?: () => void;
  showText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'default',
  className = '',
  onClick,
  showText = true,
}) => {
  const { settings, setCurrentPage } = useApp();
  const [imageError, setImageError] = useState(false);

  // Logo source resolution: Custom Admin URL -> Default Asset
  const logoSrc = (!imageError && settings?.logo_url && settings.logo_url.trim().length > 0)
    ? settings.logo_url
    : defaultLogoAsset;

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      setCurrentPage('home');
    }
  };

  // Dimensions based on variant
  const getContainerStyle = () => {
    switch (variant) {
      case 'compact':
        return 'h-9 md:h-10';
      case 'hero':
        return 'h-20 md:h-24';
      case 'minimal':
      case 'emblem':
        return 'h-10 w-10';
      default:
        return 'h-11 md:h-12';
    }
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      className={`group inline-flex items-center gap-3 cursor-pointer select-none transition-all duration-300 focus:outline-none ${className}`}
      title={`${settings?.site_name || 'DIGIFIXX'} — ${settings?.tagline || 'DIGITAL • DESIGN • TECHNOLOGY'}`}
    >
      {/* Official 3D Metallic DIGIFIXX Logo Image with Dynamic Glow */}
      <div className={`relative flex items-center justify-center shrink-0 ${getContainerStyle()}`}>
        {/* Ambient Gold/Silver Specular Glow */}
        <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-amber-500/20 via-yellow-400/10 to-amber-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        <img
          src={logoSrc}
          alt={`${settings?.site_name || 'DIGIFIXX'} Official Logo`}
          onError={() => setImageError(true)}
          className={`relative z-10 h-full w-auto object-contain rounded-lg filter drop-shadow-[0_2px_12px_rgba(245,158,11,0.25)] transition-transform duration-300 group-hover:scale-105 ${
            variant === 'emblem' ? 'aspect-square object-cover' : ''
          }`}
          loading="eager"
        />
      </div>

      {/* Accompanying Dynamic Brand Title & Tagline (if requested or standalone typography needed) */}
      {showText && variant === 'hero' && (
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-display font-black tracking-[0.18em] text-metallic-silver text-2xl md:text-3xl leading-none">
              {settings?.site_name || 'DIGIFIXX'}
            </span>
            <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b] animate-pulse" />
          </div>
          <span className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-metallic-gold uppercase leading-tight mt-1">
            {settings?.tagline || 'DIGITAL • DESIGN • TECHNOLOGY'}
          </span>
        </div>
      )}
    </div>
  );
};
