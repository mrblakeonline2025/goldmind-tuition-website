
import * as React from 'react';
import { useCMS } from '../App';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * GoldMind Tuition Official Logo Component
 * Dynamically renders the official brand assets from CMS settings.
 */
const Logo: React.FC<LogoProps> = ({ className = "h-10 md:h-12", variant = 'dark' }) => {
  const { state } = useCMS();
  const { logoUrl, siteName, invertLogoInFooter } = state.settings;

  // If no logoUrl is provided in backend, we return text-based branding lockup
  if (!logoUrl) {
    return (
      <div className={`flex flex-col select-none ${className}`}>
        <div className="flex items-baseline leading-none">
          <span className="text-[1.1em] font-[900] tracking-tighter text-gold">Gold</span>
          <span className={`text-[1.1em] font-[900] tracking-tighter ${variant === 'light' ? 'text-white' : 'text-slate-900'}`}>Mind</span>
        </div>
        <div className={`text-[0.4em] font-black tracking-[0.4em] uppercase -mt-1 ${variant === 'light' ? 'text-slate-400' : 'text-slate-500'}`}>
          Tuition
        </div>
      </div>
    );
  }

  // Determine if we should apply the white-out filter
  const shouldInvert = variant === 'light' && invertLogoInFooter;

  return (
    <div className={`flex items-center select-none ${className}`}>
      <img 
        src={logoUrl} 
        alt={siteName} 
        className="h-full w-auto object-contain"
        style={{ 
          filter: shouldInvert ? 'brightness(0) invert(1)' : 'none' 
        }}
      />
    </div>
  );
};

export default Logo;
