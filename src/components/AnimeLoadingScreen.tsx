import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

interface AnimeLoadingScreenProps {
  onComplete: () => void;
}

const AnimeLoadingScreen: React.FC<AnimeLoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [showPressStart, setShowPressStart] = useState(false);

  const loadingTexts = [
    'INITIALIZING DESIGN.EXE...',
    'LOADING PORTFOLIO ASSETS...',
    'BOOTING PIXEL PROTOCOLS...',
    'ESTABLISHING SYSTEM CONNECTION...',
    'PORTFOLIO.OS READY FOR DEPLOYMENT'
  ];

  useEffect(() => {
    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setShowPressStart(true);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    // Text cycling
    const textInterval = setInterval(() => {
      setCurrentText(prev => {
        const currentIndex = loadingTexts.indexOf(prev);
        const nextIndex = (currentIndex + 1) % loadingTexts.length;
        return loadingTexts[nextIndex];
      });
    }, 1200);

    // Initial text
    setCurrentText(loadingTexts[0]);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, []);

  const handleStart = () => {
    onComplete();
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && showPressStart) {
      handleStart();
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [showPressStart]);

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-900 overflow-hidden">
      {/* Background Effects - matching homepage */}
      <div className="absolute inset-0 blueprint-grid opacity-20"></div>
      <div className="absolute inset-0 overflow-hidden">
        <div className="scanline-animation opacity-20"></div>
        <div className="scanline-animation opacity-10" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Floating Elements - matching homepage style */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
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
        
        {/* Floating pixel symbols - matching homepage */}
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

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <div className="text-center max-w-lg mx-auto">
          
          {/* System Boot Frame - matching homepage style */}
          <div className="pixel-card-enhanced border-green-400 p-8 mb-8 relative">
            {/* Corner Decorations - matching homepage */}
            <div className="absolute -top-1 -left-1 w-3 h-3 bg-cyan-400 border border-slate-900"></div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-400 border border-slate-900"></div>
            <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-yellow-400 border border-slate-900"></div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border border-slate-900"></div>
            
            {/* Bracket Decorations - matching homepage */}
            <div className="absolute -left-6 top-1/2 transform -translate-y-1/2 pixel-font text-cyan-400 text-lg">[</div>
            <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 pixel-font text-cyan-400 text-lg">]</div>
            
            {/* Central Logo with energy effects */}
            <div className="relative mb-8">
              <div className="relative inline-block">
                {/* Energy pulse rings */}
                <div className="absolute inset-0 border-2 border-cyan-400 rounded-full animate-ping opacity-75"></div>
                <div className="absolute inset-0 border-2 border-purple-400 rounded-full animate-ping opacity-50" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-20 h-20 bg-slate-800 border-3 border-cyan-400 flex items-center justify-center relative z-10">
                  <Zap className="w-12 h-12 text-cyan-400 animate-pulse" />
                </div>
              </div>
            </div>

            {/* System Title */}
            <div className="mb-6">
              <h1 className="pixel-font text-2xl text-cyan-400 mb-2 tracking-wider">
                SEBIN.MANGALAN.OS
              </h1>
              <div className="pixel-font text-sm text-magenta-400 anime-text-glow-magenta">
                [ SEBIN.MANGALAN.EXE ]
              </div>
            </div>

            <div className="mb-8">
              <div className="terminal-frame p-4">
                <div className="font-mono text-green-400 text-sm">
                  <span className="animate-blink-cursor">{'>'}</span> {currentText}
                  <span className="terminal-cursor">_</span>
                </div>
              </div>
            </div>

            {/* Progress Bar - matching homepage style */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="pixel-font text-xs text-cyan-400">LOADING</span>
                <span className="pixel-font text-xs text-purple-400">{progress}%</span>
              </div>
              <div className="pixel-progress-enhanced">
                <div 
                  className="pixel-progress-fill-enhanced"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* System Status */}
            <div className="space-y-2 mb-8">
              <div className="flex items-center justify-center space-x-2 text-xs font-mono">
                <div className="w-2 h-2 bg-green-400 blink"></div>
                <span className="text-green-400">DESIGN_ENGINE: ONLINE</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-xs font-mono">
                <div className="w-2 h-2 bg-cyan-400 blink" style={{ animationDelay: '0.5s' }}></div>
                <span className="text-cyan-400">PIXEL_ENGINE: ACTIVE</span>
              </div>
              <div className="flex items-center justify-center space-x-2 text-xs font-mono">
                <div className="w-2 h-2 bg-purple-400 blink" style={{ animationDelay: '1s' }}></div>
                <span className="text-purple-400">PORTFOLIO_PROTOCOLS: LOADED</span>
              </div>
            </div>
          </div>

          {/* Press Start Button */}
          {showPressStart && (
            <div className="animate-fade-in">
              <button
                onClick={handleStart}
                className="pixel-font text-lg text-yellow-400 animate-blink-cursor hover:text-yellow-300 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-slate-900 border-2 border-yellow-400 px-6 py-3 bg-slate-800 hover:bg-yellow-400 hover:text-slate-900"
                aria-label="Start portfolio"
              >
                ▶ PRESS START ◀
              </button>
              <div className="pixel-font text-xs text-gray-400 mt-4">
                [ PRESS ENTER OR CLICK TO CONTINUE ]
              </div>
            </div>
          )}

          {/* UI Details - matching homepage style */}
          <div className="absolute top-4 left-4">
            <div className="pixel-font text-xs text-cyan-400 bg-slate-900/80 border border-cyan-400 px-2 py-1">
              [ SYSTEM_BOOT.EXE ]
            </div>
          </div>
          
          <div className="absolute top-4 right-4">
            <div className="pixel-font text-xs text-purple-400 bg-slate-900/80 border border-purple-400 px-2 py-1">
              [ v2024.DESIGN ]
            </div>
          </div>

          <div className="absolute bottom-4 left-4">
            <div className="flex items-center space-x-2 bg-slate-900/80 border border-green-400 px-2 py-1">
              <div className="w-2 h-2 bg-green-400 blink"></div>
              <span className="pixel-font text-xs text-green-400">READY</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeLoadingScreen;