import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showText = true }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Logo Icon - Stylized flower with leaves */}
      <div className="relative w-10 h-10">
        {/* Flower petals */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Center circle */}
          <circle cx="20" cy="20" r="5" fill="#FF6B35" />
          
          {/* Petals - Orange */}
          <ellipse cx="20" cy="11" rx="3.5" ry="6" fill="#FF6B35" opacity="0.9" />
          <ellipse cx="20" cy="29" rx="3.5" ry="6" fill="#FF6B35" opacity="0.9" />
          <ellipse cx="11" cy="20" rx="6" ry="3.5" fill="#FF6B35" opacity="0.9" />
          <ellipse cx="29" cy="20" rx="6" ry="3.5" fill="#FF6B35" opacity="0.9" />
          
          <ellipse cx="14.5" cy="14.5" rx="4" ry="5" fill="#FF8A65" opacity="0.8" transform="rotate(-45 14.5 14.5)" />
          <ellipse cx="25.5" cy="14.5" rx="4" ry="5" fill="#FF8A65" opacity="0.8" transform="rotate(45 25.5 14.5)" />
          <ellipse cx="14.5" cy="25.5" rx="4" ry="5" fill="#FF8A65" opacity="0.8" transform="rotate(45 14.5 25.5)" />
          <ellipse cx="25.5" cy="25.5" rx="4" ry="5" fill="#FF8A65" opacity="0.8" transform="rotate(-45 25.5 25.5)" />
          
          {/* Leaves - Green */}
          <path
            d="M6 35 Q 8 28, 12 25 Q 10 28, 8 35 Z"
            fill="#4CAF50"
            opacity="0.9"
          />
          <path
            d="M34 35 Q 32 28, 28 25 Q 30 28, 32 35 Z"
            fill="#66BB6A"
            opacity="0.9"
          />
        </svg>
      </div>
      
      {/* Brand Name */}
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-bold text-xl" style={{ color: '#FF6B35' }}>
            Sun<span style={{ color: '#4CAF50' }}>Flower</span>
          </span>
          <span className="text-xs text-muted-foreground tracking-wider">PREMIUM FLOWERS</span>
        </div>
      )}
    </div>
  );
};
