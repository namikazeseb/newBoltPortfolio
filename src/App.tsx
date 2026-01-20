import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnimeLoadingScreen from './components/AnimeLoadingScreen';
import MobileNav from './components/MobileNav';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Journey from './components/Journey';
import Experiments from './components/Experiments';
import Contact from './components/Contact';
import Background from './components/Background';
import KonamiCode from './components/KonamiCode';
import CaseStudy from './components/CaseStudy';
import FinwiseCaseStudy from './components/FinwiseCaseStudy';
import NauticaCoreCaseStudy from './components/NauticaCoreCaseStudy';
import ProductSpaceCaseStudy from './components/ProductSpaceCaseStudy';
import Pier39CaseStudy from './components/Pier39CaseStudy';

function App() {
  const [konamiUnlocked, setKonamiUnlocked] = useState(false);
  const [currentSection, setCurrentSection] = useState('hero');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'hero',
        'about',
        'work',
        'journey',
        'experiments',
        'contact',
      ];
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setCurrentSection(sections[i]);
          break;
        }
      }

      // Show/hide scroll to top button
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();

    // Prevent multiple rapid clicks
    if (isNavigating) return;

    setIsNavigating(true);
    setCurrentSection(sectionId);

    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      // Check for reduced motion preference
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        // Instant scroll for reduced motion
        targetElement.scrollIntoView();
        setIsNavigating(false);
      } else {
        // Add entering animation class
        targetElement.classList.add('section-entering');

        // Smooth scroll
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });

        // Trigger slide-up animation after scroll starts
        setTimeout(() => {
          targetElement.classList.remove('section-entering');
          targetElement.classList.add('section-entered');
          targetElement.classList.add('animate-section-slide-up');

          // Reset navigation state
          setTimeout(() => {
            setIsNavigating(false);
          }, 800);
        }, 300);
      }
    } else {
      setIsNavigating(false);
    }
  };

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  // Show loading screen on first visit
  if (showLoadingScreen) {
    return <AnimeLoadingScreen onComplete={() => setShowLoadingScreen(false)} />;
  }
  return (
    <Router>
      <Routes>
        <Route
          path="/case-study/fleet-management-portal"
          element={<CaseStudy />}
        />
        <Route
          path="/case-study/finwise-rebuild"
          element={<FinwiseCaseStudy />}
        />
        <Route
          path="/case-study/nauticacore-fleet-portal"
          element={<NauticaCoreCaseStudy />}
        />
        <Route
          path="/case-study/product-space-redesign"
          element={<ProductSpaceCaseStudy />}
        />
        <Route
          path="/case-study/pier39-ai-dashboard"
          element={<Pier39CaseStudy />}
        />
        <Route
          path="/"
          element={
            <div className="bg-slate-900 text-white min-h-screen relative overflow-x-hidden">
              {/* Skip to main content link */}
              <a href="#main-content" className="skip-link focus-ring">
                Skip to main content
              </a>

              <Background />
              <KonamiCode onUnlock={() => setKonamiUnlocked(true)} />

              {/* Navigation */}
              <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-sm border-b-2 border-green-400/30">
                <div className="container mx-auto px-4 pt-6 pb-0">
                  <div className="flex justify-between items-center">
                    <a
                      href="/"
                      className="pixel-font text-green-400 text-lg hover:text-cyan-400 transition-colors focus-ring pixel-cursor no-underline"
                    >
                      <img
                        src="/kindpng_6758232.png"
                        alt="Favicon"
                        className="w-4 h-4 md:w-6 md:h-6 inline-block mr-2 rounded-full"
                        style={{
                          imageRendering: 'auto',
                          filter: 'contrast(1.3) brightness(1.2) saturate(1.1)',
                          WebkitFilter:
                            'contrast(1.3) brightness(1.2) saturate(1.1)',
                          objectFit: 'cover',
                        }}
                      />
                      <span className="text-purple-400 animate-blink-cursor">
                        {'>'}
                      </span>
                      <span className="hidden sm:inline ml-1">DESIGN.EXE</span>
                      <span className="sm:hidden ml-1">DESIGN</span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-6">
                      {[
                        'hero',
                        'about',
                        'work',
                        'journey',
                        'experiments',
                        'contact',
                      ].map((section) => (
                        <a
                          key={section}
                          href={`#${section}`}
                          onClick={(e) => handleNavClick(e, section)}
                          className={`pixel-font text-xs uppercase tracking-wider pixel-cursor nav-item ${
                            currentSection === section
                              ? 'text-green-400 nav-active'
                              : 'text-gray-400 hover:text-cyan-400'
                          }`}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleNavClick(e as any, section);
                            }
                          }}
                        >
                          {section === 'hero' ? 'HOME' : section}
                        </a>
                      ))}
                    </div>

                    {/* ✅ Replaced Mobile Menu Button with MobileNav */}
                    <div className="md:hidden">
                      <MobileNav />
                    </div>
                  </div>
                </div>
              </nav>

              {/* Main Content */}
              <main id="main-content">
                <section id="hero">
                  <Hero />
                </section>
                <section id="about">
                  <About />
                </section>
                <section id="work">
                  <Work />
                </section>
                <section id="journey">
                  <Journey />
                </section>
                <section id="experiments">
                  <Experiments />
                </section>
                <section id="contact">
                  <Contact />
                </section>
              </main>

              {/* Scroll to Top Button */}
              <button
                onClick={scrollToTop}
                className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
                aria-label="Scroll to top"
                style={{ outline: 'none' }}
                onFocus={(e) => (e.target.style.outline = '2px solid #22d3ee')}
                onBlur={(e) => (e.target.style.outline = 'none')}
              >
                ↑
              </button>

              {/* Konami Code Overlay */}
              {konamiUnlocked && (
                <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
                  <div className="text-center">
                    <div className="pixel-font text-4xl text-green-400 mb-4 animate-bounce-pixel">
                      ACCESS GRANTED
                    </div>
                    <div className="pixel-font text-xl text-yellow-400 mb-8">
                      [ HIDDEN PROJECT UNLOCKED ]
                    </div>
                    <div className="pixel-card p-6 border-green-400 max-w-md">
                      <h3 className="pixel-font text-2xl text-green-400 mb-4">
                        SECRET PROJECT
                      </h3>
                      <p className="font-mono text-gray-300 mb-4">
                        A hidden experimental game UI I've been working on...
                      </p>
                      <button
                        onClick={() => setKonamiUnlocked(false)}
                        className="pixel-button pixel-cursor"
                        style={{ outline: 'none' }}
                        onFocus={(e) =>
                          (e.target.style.outline = '2px solid #22d3ee')
                        }
                        onBlur={(e) => (e.target.style.outline = 'none')}
                      >
                        [ CLOSE ]
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
