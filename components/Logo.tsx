import React from 'react';
import Image from 'next/image';

interface LogoProps {
  size?: number;
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ size = 32, className = '', showText = true }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Icon using existing app icon */}
      <div className="relative shrink-0">
        <Image
          src="/icons/web/icon-192.png"
          alt="VisionForge AI Logo"
          width={size}
          height={size}
          className="rounded-full"
        />
      </div>

      {/* Text */}
      {showText && (
        <span className="font-bold text-xl tracking-tight whitespace-nowrap">
          VisionForge <span className="text-indigo-400">AI</span>
        </span>
      )}
    </div>
  );
};

export default Logo;
