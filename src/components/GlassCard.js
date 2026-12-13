'use client';

import React from 'react';
import { GlassLayer, OBSIDIAN_CARD_OPTICS, useLiquidGlass } from '@/components/liquid-glass';

export default function GlassCard({ 
  children, 
  className = "", 
  accent = "purple", // "purple", "cyan"
  onClick 
}) {
  const { enabled: liquidGlassEnabled } = useLiquidGlass();

  const accentClasses = {
    purple: "hover:border-accent-purple/40 hover:shadow-[0_0_25px_rgba(139,92,246,0.15)]",
    cyan: "hover:border-accent-cyan/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)]",
  };

  const selectedAccentClass = accentClasses[accent] || accentClasses.purple;
  const opticsKey = accent === 'cyan' ? 'cyan' : 'purple';

  return (
    <div 
      onClick={onClick}
      data-glass-host={liquidGlassEnabled ? '' : undefined}
      className={`relative glass-panel rounded-xl p-5 md:p-6 transition-all duration-500 ease-out transform hover:-translate-y-1 ${selectedAccentClass} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {liquidGlassEnabled && (
        <GlassLayer
          material="clear"
          tint={0.68}
          blur={4}
          swell={false}
          optics={OBSIDIAN_CARD_OPTICS[opticsKey]}
        />
      )}

      {/* Decorative inner gothic notch or line */}
      <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      {children}
    </div>
  );
}
