import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 bg-slate-900">
      {/* Blueprint Grid */}
      <div className="absolute inset-0 blueprint-grid opacity-20"></div>

      {/* Animated Scanlines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="scanline-animation opacity-20"></div>
        <div className="scanline-animation opacity-10" style={{ animationDelay: '3s' }}></div>
        <div className="scanline-animation opacity-15" style={{ animationDelay: '6s' }}></div>
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-green-400 opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 3}s`,
            }}
          />
        ))}
        
        {/* Floating pixel symbols */}
        {['▲', '●', '■', '♦'].map((symbol, i) => (
          <div
            key={`symbol-${i}`}
            className="absolute text-cyan-400 opacity-10 pixel-font text-xs animate-float"
            style={{
              left: `${20 + (i * 20)}%`,
              top: `${10 + (i * 15)}%`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${6 + Math.random() * 2}s`,
            }}
          >
            {symbol}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Background;