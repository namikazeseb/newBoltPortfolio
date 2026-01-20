import React, { useState, useEffect } from 'react';
import { Palette, Heart, Gamepad2 } from 'lucide-react';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullText = "CRAFTING DIGITAL EXPERIENCES WITH PIXEL PRECISION";

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 80);

    return () => clearInterval(typing);
  }, []);

  useEffect(() => {
    const cursor = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => clearInterval(cursor);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="container mx-auto text-center relative z-10 max-w-4xl px-4">
        
        {/* System Header */}
        <div className="mb-8">
          <div className="pixel-font text-xs sm:text-sm text-green-400 mb-2">
            <span className="animate-blink-cursor">{'>'}</span> You are in a genjutsu! Welcome to my world!
          </div>
        </div>

        {/* HUD-Style Avatar Block */}
        <div className="mb-12">
          <div className="pixel-hud-container mx-auto mb-8 w-[140px] h-[140px] sm:w-[170px] sm:h-[170px] md:w-[200px] md:h-[200px]">
            {/* HUD Frame */}
            <div className="pixel-hud-frame w-full h-full">
              {/* Corner Decorations */}
              <div className="absolute -top-1 -left-1 w-2 h-2 sm:w-3 sm:h-3 bg-cyan-400 border border-slate-900"></div>
              <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-purple-400 border border-slate-900"></div>
              <div className="absolute -bottom-1 -left-1 w-2 h-2 sm:w-3 sm:h-3 bg-yellow-400 border border-slate-900"></div>
              <div className="absolute -bottom-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-400 border border-slate-900"></div>
              
              {/* Bracket Decorations */}
              <div className="absolute -left-4 sm:-left-6 top-1/2 transform -translate-y-1/2 pixel-font text-cyan-400 text-sm sm:text-lg">[</div>
              <div className="absolute -right-4 sm:-right-6 top-1/2 transform -translate-y-1/2 pixel-font text-cyan-400 text-sm sm:text-lg">]</div>
              
              {/* Character Sprite Container */}
              <div className="pixel-character-container w-full h-full">
                {/* Character Image */}
                <img 
                  src="/ems_kagami-ms-itachi-big.gif" 
                  alt="Character Sprite" 
                  className="w-full h-full object-cover pixel-art-effect"
                />
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="pixel-font text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-cyan-400 mb-4">
            <span className="ml-2">SEBIN</span>
            <span className="text-purple-400 mx-2">.</span>
            <span>MANGALAN</span>
          </h1>
          <div className="pixel-font text-sm sm:text-base md:text-lg text-gray-300">
            <span className="text-green-400">[</span>
            <span className="text-yellow-400 mx-2">PRODUCT_DESIGNER</span>
            <span className="text-green-400">]</span>
          </div>
        </div>

        {/* Terminal Tagline */}
        <div className="mb-12">
          <div className="terminal-frame mx-auto max-w-full">
            <div className="terminal-content">
              <span className="text-green-400 mr-2">$</span>
              <span className="text-gray-300">{text}</span>
              <span className={`terminal-cursor ${showCursor ? 'opacity-100' : 'opacity-0'}`}>_</span>
            </div>
          </div>
        </div>

        {/* Pixel Interest Icons */}
        <div className="mb-6">
          <div className="flex justify-center items-end space-x-6 sm:space-x-8 md:space-x-12">
            <div className="pixel-interest-item">
              <div className="pixel-icon-container pixel-icon-design">
                <Palette className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </div>
              <span className="pixel-interest-label">DESIGN</span>
            </div>
            <div className="pixel-interest-item">
              <div className="pixel-icon-container pixel-icon-anime">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </div>
              <span className="pixel-interest-label">ANIME</span>
            </div>
            <div className="pixel-interest-item">
              <div className="pixel-icon-container pixel-icon-gaming">
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </div>
              <span className="pixel-interest-label">GAMING</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mb-12">
          <a 
            href="#work" 
            onClick={(e) => {
              e.preventDefault();
              const workSection = document.getElementById('work');
              if (workSection) {
                const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                workSection.scrollIntoView({
                  behavior: prefersReducedMotion ? 'auto' : 'smooth',
                  block: 'start'
                });
              }
            }}
            className="btn-primary pixel-cursor focus-ring no-underline inline-block hover-scale"
            style={{ marginTop: '2rem' }}
          >
            <span className="text-yellow-400 animate-blink-cursor mr-2">{'>'}</span>
            <span className="hidden sm:inline">EXPLORE_PORTFOLIO</span>
            <span className="sm:hidden">EXPLORE</span>
          </a>
        </div>
        
        {/* Scroll Indicator - moved below CTA */}
        <div className="flex flex-col items-center mb-12">
          <div className="pixel-scroll-indicator scroll-glitch">
            <div className="scroll-dot"></div>
          </div>
          <div className="pixel-font text-xs text-high-contrast mt-2 hidden sm:block">SCROLL</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;