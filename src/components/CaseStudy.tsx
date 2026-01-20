import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Users, Smartphone, CheckCircle, AlertTriangle, BarChart3, Shield, Zap, Target, ExternalLink, Mail, Calendar, MapPin, Award, Monitor, Palette, Code, Navigation, Brain, Gamepad2, Focus, Menu, X } from 'lucide-react';

const CaseStudy: React.FC = () => {
  const [skillsAnimated, setSkillsAnimated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSkillsAnimated(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Loading screen timer
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(loadingTimer);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (isLoading) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // If reduced motion is preferred, show all sections immediately
      const sections = document.querySelectorAll('[data-section]');
      const sectionIds = Array.from(sections).map(section => section.getAttribute('data-section')).filter(Boolean);
      setVisibleSections(new Set(sectionIds));
    } else {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('data-section');
            if (sectionId) {
              setVisibleSections(prev => new Set([...prev, sectionId]));
              
              const sectionElement = entry.target as HTMLElement;
              
              // Simple fade-up animation
              sectionElement.classList.remove('section-hidden');
              sectionElement.classList.add('section-visible');
              sectionElement.classList.add('animate-simple-fade-up');
            }
          }
        });
      }, observerOptions);

      // Observe all sections
      const sections = document.querySelectorAll('[data-section]');
      sections.forEach((section, index) => {
        section.classList.add('section-hidden');
        observer.observe(section);
      });

      return () => observer.disconnect();
    }
  }, [isLoading]);

  const designPrinciples = [
    {
      icon: <Target className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: 'FOCUSED OVER FLASHY',
      description: 'Clear task prioritization beats visual noise'
    },
    {
      icon: <Navigation className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: 'NAVIGATION = USER TRUST',
      description: 'Predictable paths build confidence in complex workflows'
    },
    {
      icon: <Brain className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: 'GROUP, DON\'T HIDE',
      description: 'Related functions live together, not buried in menus'
    },
    {
      icon: <Gamepad2 className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: 'CALM, NOT BORING',
      description: 'Professional doesn\'t mean personality-free'
    }
  ];

  const timeline = [
    { week: 'Week 1', icon: '🧭', label: 'DISCOVERY', summary: 'User interviews, system audit, competitive analysis' },
    { week: 'Week 2', icon: '✍️', label: 'IA + FLOW', summary: 'Information architecture and user flow mapping' },
    { week: 'Week 3', icon: '🎨', label: 'UI DESIGN', summary: 'Wireframes, visual design, component library' },
    { week: 'Week 4', icon: '✅', label: 'POLISH + SHIP', summary: 'Final visuals, prototypes, handoff documentation' }
  ];

  const results = [
    { metric: '40%', description: 'Faster task completion time', icon: <Clock className="w-4 h-4 sm:w-6 sm:h-6" /> },
    { metric: '60%', description: 'Reduction in support queries', icon: <Users className="w-4 h-4 sm:w-6 sm:h-6" /> },
    { metric: '100%', description: 'Mobile responsive coverage', icon: <Smartphone className="w-4 h-4 sm:w-6 sm:h-6" /> },
    { metric: '★★★★★', description: 'Client satisfaction rating', icon: <Shield className="w-4 h-4 sm:w-6 sm:h-6" /> }
  ];

  const takeaways = [
    '🔧 Clean IA is half the battle — good structure makes everything else possible',
    '🎮 UX is level design with real-world stakes — every click matters',
    '🗺️ Simplicity wins trust — especially in high-stakes maritime compliance',
    '🎤 Solo doesn\'t mean silent — I learned to present design decisions clearly'
  ];

  const handleMenuClose = () => {
    setMobileMenuOpen(false);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleMenuClose();
    }
  };

  // Loading Screen Component
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="pixel-card-enhanced border-green-400 p-4 sm:p-8 max-w-sm mx-auto">
            <div className="space-y-4 sm:space-y-6">
              <div className="pixel-font text-green-400 text-lg sm:text-xl mb-4 sm:mb-8">
                [ CASE_FILE.LOADING... ]
              </div>
              
              <div className="space-y-2 sm:space-y-4 font-mono text-gray-300 text-sm">
                <div className="typing-animation" style={{ animationDelay: '0.5s' }}>
                  ACCESSING_SYSTEM.EXE
                </div>
                <div className="typing-animation" style={{ animationDelay: '1s' }}>
                  BOOTING_CASE_UI...
                </div>
                <div className="typing-animation text-green-400" style={{ animationDelay: '1.5s' }}>
                  ACCESS GRANTED ✅
                </div>
              </div>
              
              {/* Loading Bar */}
              <div className="mt-4 sm:mt-8">
                <div className="pixel-progress-enhanced">
                  <div className="loading-bar-fill"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background Effects */}
        <div className="absolute inset-0 blueprint-grid opacity-10"></div>
        <div className="absolute inset-0 overflow-hidden">
          <div className="scanline-animation opacity-20"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 text-white min-h-screen relative overflow-x-hidden">
      {/* Enhanced Background */}
      <div className="fixed inset-0 z-0 bg-slate-900">
        <div className="absolute inset-0 blueprint-grid opacity-10"></div>
        <div className="absolute inset-0 overflow-hidden">
          <div className="scanline-animation opacity-10"></div>
          <div className="scanline-animation opacity-5" style={{ animationDelay: '4s' }}></div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-green-400/30">
        <div className="w-full px-4 py-3">
          <div className="flex justify-between items-center">
            <Link to="/" className="pixel-font text-green-400 text-sm sm:text-lg pixel-cursor hover:text-cyan-400 transition-colors focus-ring">
              <img 
                src="/kindpng_6758232.png" 
                alt="Favicon" 
                className="w-4 h-4 sm:w-6 sm:h-6 inline-block mr-2 rounded-full"
                style={{ 
                  imageRendering: 'auto',
                  filter: 'contrast(1.3) brightness(1.2) saturate(1.1)',
                  WebkitFilter: 'contrast(1.3) brightness(1.2) saturate(1.1)',
                  objectFit: 'cover'
                }}
              />
              <span className="text-purple-400 animate-blink-cursor">{'>'}</span> 
              <span className="ml-1 hidden sm:inline">DESIGN.EXE</span>
              <span className="ml-1 sm:hidden">DESIGN</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex">
              <Link 
                to="/#work"
                className="pixel-button-enhanced flex items-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300"
                aria-label="Back to work section"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK_TO_WORK</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden pixel-font text-xs text-cyan-400 border-2 border-cyan-400 px-3 py-2 hover:bg-cyan-400 hover:text-slate-900 transition-all duration-300 min-h-[44px] min-w-[44px] focus:outline-2 focus:outline-cyan-400 focus:outline-offset-2 flex items-center justify-center pixel-glow-subtle"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              role="button"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 md:hidden mobile-menu-overlay"
          onClick={handleOverlayClick}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"></div>
        </div>
      )}

      {/* Mobile Menu */}
      <div className={`fixed top-0 left-0 h-full w-4/5 max-w-sm z-50 md:hidden transform transition-all duration-300 ease-out ${
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-full bg-slate-900/98 backdrop-blur-md border-r-2 border-cyan-400/50 mobile-menu-panel shadow-2xl shadow-cyan-400/20">
          {/* Menu Header */}
          <div className="p-4 border-b border-gray-700 bg-slate-800/50">
            <div className="flex items-center justify-between">
              <div className="pixel-font text-cyan-400 text-sm">
                <span className="text-purple-400 animate-blink-cursor">{'>'}</span> DESIGN.EXE
                <div className="text-xs text-gray-400 mt-1">[ NAVIGATION_MENU ]</div>
              </div>
              <button
                onClick={handleMenuClose}
                className="text-gray-400 hover:text-cyan-400 transition-colors p-2 min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-2 focus:outline-cyan-400 focus:outline-offset-2 border border-gray-600 hover:border-cyan-400"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Menu Content */}
          <div className="p-4 space-y-4 overflow-y-auto h-full pb-20">
            {/* Navigation Links */}
            <div className="space-y-3">
              <Link 
                to="/#work"
                className="mobile-nav-link flex items-center space-x-3 p-4 rounded border border-gray-600 hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 focus:outline-2 focus:outline-cyan-400 focus:outline-offset-2 min-h-[48px]"
                onClick={handleMenuClose}
              >
                <ArrowLeft className="w-4 h-4 text-cyan-400" />
                <span className="pixel-font text-xs text-gray-300 hover:text-cyan-400 tracking-wide">BACK_TO_PROJECTS</span>
              </Link>

              <button 
                className="mobile-nav-link w-full flex items-center space-x-3 p-4 rounded border border-gray-600 hover:border-purple-400 hover:bg-purple-400/10 transition-all duration-300 focus:outline-2 focus:outline-purple-400 focus:outline-offset-2 min-h-[48px]"
                onClick={() => {
                  handleMenuClose();
                  alert('Prototype coming soon!');
                }}
              >
                <ExternalLink className="w-4 h-4 text-purple-400" />
                <span className="pixel-font text-xs text-gray-300 hover:text-purple-400 tracking-wide">VIEW_PROTOTYPE</span>
              </button>

              <Link 
                to="/#contact"
                className="mobile-nav-link flex items-center space-x-3 p-4 rounded border border-gray-600 hover:border-green-400 hover:bg-green-400/10 transition-all duration-300 focus:outline-2 focus:outline-green-400 focus:outline-offset-2 min-h-[48px]"
                onClick={handleMenuClose}
              >
                <Mail className="w-4 h-4 text-green-400" />
                <span className="pixel-font text-xs text-gray-300 hover:text-green-400 tracking-wide">CONTACT_ME</span>
              </Link>
            </div>

            {/* Menu Footer */}
            <div className="pt-4 border-t border-gray-700">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-green-400 blink"></div>
                <span className="pixel-font text-xs text-green-400">SYSTEM_ONLINE</span>
              </div>
              <div className="pixel-font text-xs text-gray-500">
                fleet.exe v2024.1
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 pt-16 sm:pt-20">
        {/* 1. Hero Section */}
        <section className="py-2 px-4" data-section="hero">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <div className="text-center mb-4 sm:mb-8">
              <h1 className="pixel-font text-xl leading-tight tracking-wide mb-2 text-cyan-400">
                FLEET MANAGEMENT PORTAL
              </h1>
              <p className="text-sm text-gray-300 mb-3 font-mono leading-snug">
                Redesigning legacy maritime compliance for clarity-driven control
              </p>
              
              {/* Tag Bar */}
              <div className="flex flex-wrap justify-center items-center gap-2 mb-4">
                <div className="flex items-center space-x-1 mobile-flat-card px-2 py-1">
                  <Users className="w-3 h-3 text-purple-400" />
                  <span className="pixel-font text-xs text-gray-300">LEAD DESIGNER</span>
                </div>
                <div className="flex items-center space-x-1 mobile-flat-card px-2 py-1">
                  <Calendar className="w-3 h-3 text-cyan-400" />
                  <span className="pixel-font text-xs text-gray-300">4 WEEKS</span>
                </div>
                <div className="flex items-center space-x-1 mobile-flat-card px-2 py-1">
                  <Monitor className="w-3 h-3 text-green-400" />
                  <span className="pixel-font text-xs text-gray-300">WEB PLATFORM</span>
                </div>
                <div className="flex items-center space-x-1 mobile-flat-card px-2 py-1">
                  <Palette className="w-3 h-3 text-yellow-400" />
                  <span className="pixel-font text-xs text-gray-300">FIGMA • PRINCIPLE</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="mobile-flat-card overflow-hidden mb-4">
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2 animate-float">🚢</div>
                    <div className="pixel-font text-cyan-400 text-sm">FINAL_DASHBOARD.PNG</div>
                    <div className="font-mono text-gray-400 text-xs mt-1">[ HERO_IMAGE_PLACEHOLDER ]</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile CTA Buttons */}
            <div className="flex flex-col space-y-2 mt-4 w-full">
              <Link 
                to="/#work"
                className="pixel-button-enhanced w-full py-2 px-4 flex items-center justify-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300"
                aria-label="Back to projects"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK_TO_PROJECTS</span>
              </Link>
              
              <button 
                className="pixel-button-secondary w-full py-2 px-4 flex items-center justify-center space-x-2 pixel-cursor focus-ring transition-all duration-300"
                aria-label="View prototype"
                onClick={() => alert('Prototype coming soon!')}
              >
                <ExternalLink className="w-4 h-4" />
                <span>VIEW_PROTOTYPE</span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. The Problem */}
        <section className="py-2 px-4 relative" data-section="problem">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-red-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> THE PROBLEM
            </h2>
            <div className="mobile-flat-card p-3">
              <p className="font-mono text-gray-300 text-sm leading-relaxed mobile-flat-card p-3">
                NauticaCore's fleet managers were drowning in their own compliance portal. Critical certification deadlines 
                were buried under nested tabs, urgent alerts got lost in cluttered dashboards, and mobile crews couldn't 
                access essential data from their devices. The powerful system had become a productivity killer.
              </p>
            </div>
          </div>
        </section>

        {/* 3. The Challenge */}
        <section className="py-2 px-4 relative" data-section="challenge">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-yellow-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> THE CHALLENGE
            </h2>
            <div className="mobile-flat-card p-3">
              <p className="font-mono text-gray-300 text-sm leading-relaxed mobile-flat-card p-3">
                How do you simplify complex maritime compliance workflows without sacrificing the depth that professionals 
                need? The redesign had to serve both seasoned fleet managers and occasional users, work flawlessly on mobile 
                devices, and make critical information instantly accessible — all while maintaining regulatory compliance standards.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Context / Discovery */}
        <section className="py-2 px-4 relative" data-section="discovery">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-cyan-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> CONTEXT / DISCOVERY
            </h2>
            <div className="mobile-flat-card p-3">
              <div className="space-y-2">
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-cyan-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Conducted 12 user interviews with fleet managers, compliance officers, and mobile crew members</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-cyan-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Performed comprehensive audit of existing portal identifying 47 unique pain points</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-cyan-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Analyzed 5 competitor platforms to understand industry standards and opportunities</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-cyan-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Mapped user roles from ship captains to shore-based managers, each with distinct needs</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-cyan-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Discovered mobile usage was 40% higher than expected, driving responsive-first approach</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Information Architecture */}
        <section className="py-2 px-4 relative" data-section="architecture">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-purple-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> INFORMATION ARCHITECTURE
            </h2>
            
            {/* IA Visual Placeholder */}
            <div className="mobile-flat-card overflow-hidden mb-3">
              <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl mb-1">🗺️</div>
                  <div className="pixel-font text-purple-400 text-xs">INFORMATION_ARCHITECTURE.PNG</div>
                  <div className="font-mono text-gray-500 text-xs mt-1">[ IA_DIAGRAM_PLACEHOLDER ]</div>
                </div>
              </div>
            </div>

            <div className="mobile-flat-card p-3">
              <h3 className="pixel-font text-sm text-purple-400 mb-3 mobile-flat-card p-2 leading-tight tracking-wide">
                [ TOP-LEVEL STRUCTURE ]
              </h3>
              <div className="space-y-2">
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-purple-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed"><strong>OVERVIEW</strong> — Dashboard with critical alerts and fleet status at-a-glance</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-purple-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed"><strong>VESSELS</strong> — Individual ship management with certification tracking</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-purple-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed"><strong>COMPLIANCE</strong> — Certification management and regulatory requirements</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-purple-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed"><strong>REPORTS</strong> — Analytics and insights for fleet performance</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-purple-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed"><strong>SETTINGS</strong> — User management and system configuration</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Design Principles */}
        <section className="py-2 px-4 relative" data-section="principles">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-green-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-purple-400 animate-blink-cursor">{'>'}</span> DESIGN PRINCIPLES
            </h2>
            
            <div className="space-y-2">
              {designPrinciples.map((principle, index) => (
                <div key={index} className="mobile-flat-card p-3 text-center">
                  <div className="text-green-400 mb-2 flex justify-center">
                    <div className="w-4 h-4">{principle.icon}</div>
                  </div>
                  <h3 className="pixel-font text-xs text-green-400 mb-2 leading-tight tracking-wide">{principle.title}</h3>
                  <p className="font-mono text-gray-300 text-xs leading-relaxed">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Timeline - Horizontal Scroll */}
        <section className="py-2 px-4 relative" data-section="timeline">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-yellow-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> TIMELINE
            </h2>
            
            {/* Horizontal Scroll Timeline */}
            <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-cyan-500/50">
              <div className="flex space-x-3 min-w-max scroll-snap-x">
                {timeline.map((item, index) => (
                  <div key={index} className="mobile-flat-card p-3 text-center w-64 flex-shrink-0 scroll-snap-start">
                    <div className="text-2xl mb-2 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                      {item.icon}
                    </div>
                    <h3 className="pixel-font text-xs text-yellow-400 mb-1 leading-tight tracking-wide">{item.week}</h3>
                    <h4 className="pixel-font text-xs text-white mb-2 leading-tight">{item.label}</h4>
                    <p className="font-mono text-gray-300 text-xs leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. The Redesign (Before & After) */}
        <section className="py-2 px-4 relative" data-section="redesign">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-cyan-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> THE REDESIGN
            </h2>
            
            <div className="space-y-3">
              {/* Dashboard Comparison */}
              <div className="space-y-3">
                <div className="mobile-flat-card">
                  <div className="p-2 bg-red-400/10 border-b border-red-400">
                    <div className="pixel-font text-red-400 text-xs">BEFORE: CLUTTERED DASHBOARD</div>
                  </div>
                  <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl mb-1">📋</div>
                      <div className="pixel-font text-red-400 text-xs">LEGACY_DASHBOARD.PNG</div>
                    </div>
                  </div>
                  <div className="p-2">
                    <p className="font-mono text-gray-300 text-xs leading-relaxed">Information scattered across multiple tabs, no clear hierarchy</p>
                  </div>
                </div>
                
                <div className="mobile-flat-card">
                  <div className="p-2 bg-green-400/10 border-b border-green-400">
                    <div className="pixel-font text-green-400 text-xs">AFTER: FOCUSED OVERVIEW</div>
                  </div>
                  <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl mb-1">📊</div>
                      <div className="pixel-font text-green-400 text-xs">NEW_DASHBOARD.PNG</div>
                    </div>
                  </div>
                  <div className="p-2">
                    <p className="font-mono text-gray-300 text-xs leading-relaxed">Critical alerts prioritized, clear visual hierarchy, mobile-optimized</p>
                  </div>
                </div>
              </div>

              {/* Navigation Comparison */}
              <div className="space-y-3">
                <div className="mobile-flat-card">
                  <div className="p-2 bg-red-400/10 border-b border-red-400">
                    <div className="pixel-font text-red-400 text-xs">BEFORE: NESTED NAVIGATION</div>
                  </div>
                  <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl mb-1">🗂️</div>
                      <div className="pixel-font text-red-400 text-xs">OLD_NAVIGATION.PNG</div>
                    </div>
                  </div>
                  <div className="p-2">
                    <p className="font-mono text-gray-300 text-xs leading-relaxed">Deep menu structures, unclear paths to key functions</p>
                  </div>
                </div>
                
                <div className="mobile-flat-card">
                  <div className="p-2 bg-green-400/10 border-b border-green-400">
                    <div className="pixel-font text-green-400 text-xs">AFTER: ROLE-BASED NAVIGATION</div>
                  </div>
                  <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl mb-1">🧭</div>
                      <div className="pixel-font text-green-400 text-xs">NEW_NAVIGATION.PNG</div>
                    </div>
                  </div>
                  <div className="p-2">
                    <p className="font-mono text-gray-300 text-xs leading-relaxed">Contextual navigation based on user role, direct access to tools</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Final UI Screens */}
        <section className="py-2 px-4 relative" data-section="ui-screens">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-purple-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> FINAL UI SCREENS
            </h2>
            
            <div className="space-y-3">
              {['FLEET_OVERVIEW', 'VESSEL_DETAILS', 'COMPLIANCE_TRACKER', 'MOBILE_DASHBOARD', 'ANALYTICS_REPORTS'].map((screen, index) => (
                <div key={index} className="mobile-flat-card overflow-hidden">
                  <div className="p-2 bg-purple-400/10 border-b border-purple-400">
                    <div className="pixel-font text-purple-400 text-xs">{screen.replace('_', ' ')}</div>
                  </div>
                  <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                        {index === 0 ? '🚢' : index === 1 ? '⚓' : index === 2 ? '📋' : index === 3 ? '📱' : '📊'}
                      </div>
                      <div className="pixel-font text-purple-400 text-sm">{screen}.PNG</div>
                      <div className="font-mono text-gray-400 text-xs mt-1">[ UI_MOCKUP_PLACEHOLDER ]</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Results */}
        <section className="py-2 px-4 relative" data-section="results">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-green-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-yellow-400 animate-blink-cursor">{'>'}</span> RESULTS
            </h2>
            
            <div className="grid grid-cols-2 gap-2 mb-4">
              {results.map((result, index) => (
                <div key={index} className="mobile-flat-card p-3 text-center">
                  <div className="text-green-400 mb-2 flex justify-center">
                    <div className="w-4 h-4">{result.icon}</div>
                  </div>
                  <div className="pixel-font text-lg text-white mb-1 leading-tight">{result.metric}</div>
                  <p className="font-mono text-gray-400 text-xs leading-relaxed">{result.description}</p>
                </div>
              ))}
            </div>

            {/* Additional Results */}
            <div className="mobile-flat-card p-3 text-center">
              <div className="space-y-2">
                <div className="flex items-center justify-center space-x-2 mobile-flat-card p-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Less confusion around certification alerts</span>
                </div>
                <div className="flex items-center justify-center space-x-2 mobile-flat-card p-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Higher clarity praised by stakeholders</span>
                </div>
                <div className="flex items-center justify-center space-x-2 mobile-flat-card p-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Successful mobile adoption across fleet crews</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Takeaways */}
        <section className="py-2 px-4 relative" data-section="takeaways">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-cyan-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> TAKEAWAYS
            </h2>
            
            <div className="mobile-flat-card p-3">
              <div className="space-y-2">
                {takeaways.map((takeaway, index) => (
                  <div key={index} className="flex items-start space-x-2 mobile-flat-card p-2">
                    <span className="font-mono text-sm mt-1">{takeaway.split(' ')[0]}</span>
                    <span className="font-mono text-gray-300 text-xs leading-relaxed">{takeaway.substring(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 12. Footer */}
        <section className="py-2 px-4 relative" data-section="footer">
          <div className="w-full max-w-screen-sm mx-auto px-4 text-center">
            <div className="flex flex-col space-y-2 w-full">
              <Link 
                to="/#work"
                className="pixel-button-enhanced w-full py-2 px-4 flex items-center justify-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300"
                aria-label="Back to projects"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK_TO_PROJECTS</span>
              </Link>
              
              <button 
                className="pixel-button-secondary w-full py-2 px-4 flex items-center justify-center space-x-2 pixel-cursor focus-ring transition-all duration-300"
                aria-label="View prototype"
                onClick={() => alert('Prototype coming soon!')}
              >
                <ExternalLink className="w-4 h-4" />
                <span>VIEW_PROTOTYPE</span>
              </button>
            </div>
          </div>
        </section>

        {/* Terminal Footer */}
        <footer className="py-3 px-4 border-t border-gray-700 bg-slate-800/30 backdrop-blur-sm">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <div className="mobile-flat-card p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 blink"></div>
                  <span className="pixel-font text-xs text-green-400">CASE_STUDY: COMPLETE</span>
                </div>
                <div className="pixel-font text-xs text-gray-400">
                  design.exe v2024.1
                </div>
              </div>
              <div className="mt-2 font-mono text-gray-400 text-xs text-center leading-relaxed">
                © 2024 SEBIN MANGALAN • FLEET MANAGEMENT PORTAL CASE STUDY
                <span className="animate-blink-cursor ml-2">_</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default CaseStudy;