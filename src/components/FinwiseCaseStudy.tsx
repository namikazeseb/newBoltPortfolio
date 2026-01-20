import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Users, TrendingUp, CheckCircle, AlertTriangle, BarChart3, Shield, Zap, Target, ExternalLink, Mail, Calendar, MapPin, Award, Monitor, Palette, Code, DollarSign, PieChart, LineChart, Navigation, Brain, Gamepad2, Focus, Smartphone, Heart, Star, Cpu, Eye, MessageCircle, Menu, X, Home } from 'lucide-react';

const FinwiseCaseStudy: React.FC = () => {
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
      icon: <Brain className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: 'AI SHOULD ASSIST, NOT REPLACE',
      description: 'Smart automation enhances human decision-making without taking control away'
    },
    {
      icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: 'CALM BY DEFAULT',
      description: 'Financial stress is reduced through thoughtful, non-overwhelming interface design'
    },
    {
      icon: <Target className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: 'GOALS DRIVE MOTIVATION',
      description: 'Personal aspirations become the primary navigation and engagement system'
    },
    {
      icon: <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: 'CONTEXTUAL NUDGES, NOT NOTIFICATIONS',
      description: 'Helpful suggestions appear at the right moment, not as interruptions'
    }
  ];

  const timeline = [
    { week: 'Week 1', icon: '🧭', label: 'DISCOVERY', summary: 'User research, pain point analysis, competitive landscape' },
    { week: 'Week 2', icon: '✍️', label: 'IA + FLOW', summary: 'Information architecture and user journey mapping' },
    { week: 'Week 3', icon: '🎨', label: 'UI DESIGN', summary: 'Visual design system, component library, prototyping' },
    { week: 'Week 4', icon: '✅', label: 'POLISH + TEST', summary: 'User testing, refinements, final documentation' }
  ];

  const researchFindings = [
    { 
      icon: '💥', 
      title: 'OVERWHELMING INTERFACES', 
      description: 'Jargon-heavy, number-dense dashboards that intimidate rather than inform',
      severity: 'CRITICAL'
    },
    { 
      icon: '🧟‍♂️', 
      title: 'TOO MANUAL', 
      description: 'Frequent manual updates required, no joy or motivation in the process',
      severity: 'HIGH'
    },
    { 
      icon: '🎭', 
      title: 'GENERIC UI', 
      description: 'One-size-fits-all interfaces with no personal relevance or customization',
      severity: 'MEDIUM'
    },
    { 
      icon: '⚠️', 
      title: 'FEELS LIKE PUNISHMENT', 
      description: 'Budget tracking becomes a source of guilt rather than empowerment',
      severity: 'CRITICAL'
    }
  ];

  const architectureZones = [
    {
      zone: 'OVERVIEW',
      subtitle: 'HQ COMMAND CENTER',
      description: 'Real-time goal & balance snapshot with intelligent insights',
      icon: '🏠',
      color: 'border-cyan-400'
    },
    {
      zone: 'PLANNING',
      subtitle: 'MISSION PLANNING',
      description: 'Goal setup & financial forecasts with AI-powered recommendations',
      icon: '🎯',
      color: 'border-purple-400'
    },
    {
      zone: 'SPENDING',
      subtitle: 'INVENTORY SYSTEM',
      description: 'Clean, categorized spending insights with smart categorization',
      icon: '💳',
      color: 'border-green-400'
    },
    {
      zone: 'INTELLIGENCE',
      subtitle: 'ADVISOR AI',
      description: 'Contextual nudges and personalized financial guidance',
      icon: '🤖',
      color: 'border-yellow-400'
    },
    {
      zone: 'CONTROL',
      subtitle: 'SETTINGS PANEL',
      description: 'Account links, permissions, and system configuration',
      icon: '⚙️',
      color: 'border-red-400'
    }
  ];

  const results = [
    { metric: '20%', description: 'Average increase in savings rate', icon: <TrendingUp className="w-4 h-4 sm:w-6 sm:h-6" /> },
    { metric: '0', description: 'Stress onboarding experience', icon: <Heart className="w-4 h-4 sm:w-6 sm:h-6" /> },
    { metric: '85%', description: 'User satisfaction with AI features', icon: <Brain className="w-4 h-4 sm:w-6 sm:h-6" /> },
    { metric: '★★★★★', description: 'Personal project achievement', icon: <Star className="w-4 h-4 sm:w-6 sm:h-6" /> }
  ];

  const takeaways = [
    '🔧 Designing calm systems requires ruthless prioritization — every element must earn its place',
    '🤖 AI nudges need perfect timing and tone, not volume — context is everything',
    '🎯 Personal goals are more motivating than generic financial advice',
    '🎮 Gamification works when it feels natural, not forced'
  ];

  const futureFeatures = [
    'AI-powered goal advisor with machine learning',
    'Adaptive mobile HUD mode for on-the-go insights',
    'Integrations with reward gamification systems',
    'Voice-activated expense logging',
    'Collaborative family finance planning'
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
          <div className="pixel-card-enhanced border-purple-400 p-4 sm:p-8 max-w-sm mx-auto">
            <div className="space-y-4 sm:space-y-6">
              <div className="pixel-font text-purple-400 text-lg sm:text-xl mb-4 sm:mb-8">
                [ CASE_FILE.LOADING... ]
              </div>
              
              <div className="space-y-2 sm:space-y-4 font-mono text-gray-300 text-sm">
                <div className="typing-animation" style={{ animationDelay: '0.5s' }}>
                  ACCESSING_FINWISE.EXE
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
                <span className="pixel-font text-xs text-gray-300 hover:text-cyan-400 tracking-wide">BACK_TO_WORK</span>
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
                finwise.exe v2023.1
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 pt-16 sm:pt-20">
        {/* 1. CASE_HEADER */}
        <section className="py-2 px-4" data-section="hero">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            {visibleSections.has('hero') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-purple-400 bg-slate-900/80 border border-purple-400 px-2 py-1 animate-fade-in hidden sm:block">
                [ MODULE_01.DEPLOYED ✅ ]
              </div>
            )}
            {/* System Access Header */}
            <div className="mobile-flat-card p-3 mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-green-400 blink"></div>
                <span className="pixel-font text-green-400 text-xs">[ SYSTEM_ACCESS_GRANTED ]</span>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="space-y-1 font-mono text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">PROJECT:</span>
                      <span className="text-white font-bold">FINWISE.BUILD.EXE</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">CLASSIFICATION:</span>
                      <span className="text-white">PERSONAL UX PROJECT</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">TIMELINE:</span>
                      <span className="text-white">4 WEEKS, 2023</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">ROLE:</span>
                      <span className="text-white">LEAD UX DESIGNER</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">MISSION_STATUS:</span>
                      <span className="text-green-400">COMPLETED</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mb-4">
              <h1 className="pixel-font text-xl leading-tight tracking-wide mb-2 text-purple-400">
                FINWISE.BUILD.EXE
              </h1>
              <p className="text-sm text-gray-300 mb-2 font-mono leading-snug">
                2023 · PERSONAL QUEST · AI + UX STRATEGY · DESKTOP APP
              </p>
              <p className="text-sm text-cyan-400 mb-4 font-mono leading-snug">
                From Financial Chaos to Confident Savings—with AI
              </p>
              
              <div className="mb-4">
                <p className="font-mono text-gray-300 text-sm leading-relaxed mobile-flat-card p-3">
                  A personal finance platform built from scratch to make saving money less stressful, 
                  more goal-oriented, and powered by intelligent automation.
                </p>
              </div>
            </div>

            {/* Hero Image with HUD Frame */}
            <div className="mobile-flat-card overflow-hidden mb-4">
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2 animate-float">💰</div>
                    <div className="pixel-font text-purple-400 text-sm">FINWISE_HUD.PNG</div>
                    <div className="font-mono text-gray-400 text-xs mt-1">[ BLUEPRINT_MOCKUP_PLACEHOLDER ]</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile CTA Buttons */}
            <div className="flex flex-col space-y-2 mt-4 w-full">
              <button 
                className="pixel-button-enhanced w-full py-2 px-4 flex items-center justify-center space-x-2 pixel-cursor transition-all duration-300"
                aria-label="View prototype"
                onClick={() => alert('Prototype coming soon!')}
              >
                <ExternalLink className="w-4 h-4" />
                <span>VIEW_PROTOTYPE</span>
              </button>
              
              <Link 
                to="/#work"
                className="pixel-button-secondary w-full py-2 px-4 flex items-center justify-center space-x-2 pixel-cursor no-underline transition-all duration-300"
                aria-label="Back to projects"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK_TO_WORK</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 2. MISSION_BRIEF.EXE */}
        <section className="py-2 px-4 relative" data-section="mission">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-cyan-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ MISSION_BRIEF.EXE ]
            </h2>
            
            <div className="space-y-2">
              <div className="mobile-flat-card p-3">
                <div className="flex items-center mb-2">
                  <div className="text-2xl mr-2 animate-float">💸</div>
                  <h3 className="pixel-font text-red-400 text-sm leading-tight">PROBLEM STATEMENT</h3>
                </div>
                <p className="font-mono text-gray-300 leading-relaxed mobile-flat-card p-2 text-sm">
                  Managing personal finances often feels like an impossible level — scattered bills, 
                  manual entry, intimidating charts. Users abandon their financial goals because 
                  existing tools feel more like punishment than empowerment.
                </p>
              </div>

              <div className="mobile-flat-card p-3">
                <div className="flex items-center mb-2">
                  <div className="text-2xl mr-2 animate-float">🎯</div>
                  <h3 className="pixel-font text-green-400 text-sm leading-tight">PROJECT VISION</h3>
                </div>
                <p className="font-mono text-gray-300 leading-relaxed mobile-flat-card p-2 text-sm">
                  Design a calm, goal-driven system that supports users emotionally and practically — 
                  without requiring spreadsheet mastery. Make saving money feel like achieving 
                  personal quests rather than restricting lifestyle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. RESEARCH_LOG.EXE */}
        <section className="py-2 px-4 relative" data-section="research">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-yellow-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ RESEARCH_LOG.EXE ]
            </h2>
            
            <div className="space-y-2 mb-4">
              {researchFindings.map((finding, index) => (
                <div key={index} className="mobile-flat-card p-3">
                  <div className="text-center mb-2">
                    <div className="text-2xl mb-1 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                      {finding.icon}
                    </div>
                    <div className={`pixel-font text-xs px-2 py-1 inline-block ${
                      finding.severity === 'CRITICAL' ? 'bg-red-400 text-black' :
                      finding.severity === 'HIGH' ? 'bg-yellow-400 text-black' :
                      'bg-gray-400 text-black'
                    }`}>
                      {finding.severity}
                    </div>
                  </div>
                  <h3 className="pixel-font text-red-400 text-xs mb-2 text-center leading-tight">{finding.title}</h3>
                  <p className="font-mono text-gray-300 text-xs leading-relaxed text-center">{finding.description}</p>
                </div>
              ))}
            </div>

            {/* Research Methodology */}
            <div className="mobile-flat-card p-3">
              <h3 className="pixel-font text-yellow-400 text-sm mb-3 mobile-flat-card p-2 leading-tight tracking-wide">
                [ RESEARCH_METHODOLOGY ]
              </h3>
              <div className="space-y-2">
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-yellow-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Conducted 12 user interviews with individuals struggling with personal finance management</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-yellow-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Analyzed 8 competitor platforms including Mint, YNAB, Personal Capital, and Clarity Money</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-yellow-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Surveyed 50+ users about their financial app usage patterns and pain points</span>
                </div>
                <div className="flex items-start space-x-2 mobile-flat-card p-2">
                  <span className="text-yellow-400 font-mono text-xs mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-xs leading-relaxed">Mapped emotional journey of financial goal setting and tracking behaviors</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. IA_BLUEPRINT.EXE */}
        <section className="py-2 px-4 relative" data-section="architecture">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-purple-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ IA_BLUEPRINT.EXE ]
            </h2>
            
            {/* Architecture Overview */}
            <div className="mobile-flat-card overflow-hidden mb-3">
              <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl mb-1">🗺️</div>
                  <div className="pixel-font text-purple-400 text-xs">GAME_MAP_ARCHITECTURE.PNG</div>
                  <div className="font-mono text-gray-500 text-xs mt-1">[ NAVIGATION_CONSOLE_PLACEHOLDER ]</div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {architectureZones.map((zone, index) => (
                <div key={index} className="mobile-flat-card p-3">
                  <div className="text-center mb-2">
                    <div className="text-2xl mb-1 animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                      {zone.icon}
                    </div>
                    <h3 className="pixel-font text-white text-xs mb-1 leading-tight">{zone.zone}</h3>
                    <div className="pixel-font text-xs text-gray-400">{zone.subtitle}</div>
                  </div>
                  <p className="font-mono text-gray-300 text-xs leading-relaxed text-center">{zone.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. DESIGN_CODE.EXE */}
        <section className="py-2 px-4 relative" data-section="design">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-green-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-purple-400 animate-blink-cursor">{'>'}</span> [ DESIGN_CODE.EXE ]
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

        {/* 6. TIMELINE - Horizontal Scroll */}
        <section className="py-2 px-4 relative" data-section="timeline">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-yellow-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ DEPLOYMENT_TIMELINE ]
            </h2>
            
            {/* Horizontal Scroll Timeline */}
            <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-cyan-500/50">
              <div className="flex space-x-3 min-w-max">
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

        {/* 7. UI_SYSTEM_DEPLOYED */}
        <section className="py-2 px-4 relative" data-section="ui">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-cyan-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ UI_SYSTEM_DEPLOYED ]
            </h2>
            
            <div className="space-y-3">
              {['OVERVIEW_HUD', 'PLANNING_CONSOLE', 'SPENDING_INVENTORY', 'AI_ADVISOR', 'CONTROL_PANEL'].map((screen, index) => (
                <div key={index} className="mobile-flat-card overflow-hidden">
                  <div className="p-2 bg-cyan-400/10 border-b border-cyan-400">
                    <div className="pixel-font text-cyan-400 text-xs">{screen.replace('_', ' ')}</div>
                  </div>
                  <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative">
                    <div className="text-center">
                      <div className="text-4xl mb-2 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                        {index === 0 ? '🏠' : index === 1 ? '🎯' : index === 2 ? '💳' : index === 3 ? '🤖' : '⚙️'}
                      </div>
                      <div className="pixel-font text-cyan-400 text-sm">{screen}.PNG</div>
                      <div className="font-mono text-gray-400 text-xs mt-1">[ UI_MOCKUP_PLACEHOLDER ]</div>
                    </div>
                    
                    {/* Callouts */}
                    <div className="absolute top-2 right-2 bg-slate-900/80 border border-cyan-400 p-1">
                      <div className="pixel-font text-cyan-400 text-xs">
                        {index === 0 ? '→ Clean HUD with real-time insights' :
                         index === 1 ? '→ Forecast your travel goal like a side quest' :
                         index === 2 ? '→ Smart categorization with visual clarity' :
                         index === 3 ? '→ AI suggests tweaks only when needed' :
                         '→ Intuitive settings without complexity'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. USER_RESULTS.SIM.EXE */}
        <section className="py-2 px-4 relative" data-section="results">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-green-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-yellow-400 animate-blink-cursor">{'>'}</span> [ USER_RESULTS.SIM.EXE ]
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

            {/* RPG-Style Testimonial */}
            <div className="mobile-flat-card p-3 text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="text-2xl mr-2 animate-float">🎮</div>
                <div className="pixel-font text-green-400 text-sm leading-tight tracking-wide">[ LEVEL UP! ]</div>
              </div>
              <blockquote className="font-mono text-gray-300 text-sm leading-relaxed mobile-flat-card p-3 mb-2">
                "I finally feel in control of my money. It's like having a personal financial advisor 
                who actually understands my goals and doesn't make me feel guilty about my spending."
              </blockquote>
              <cite className="pixel-font text-cyan-400 text-xs">– Test User #002</cite>
            </div>
          </div>
        </section>

        {/* 9. SYSTEM_DIAGNOSTICS.EXE */}
        <section className="py-2 px-4 relative" data-section="diagnostics">
          <div className="w-full max-w-screen-sm mx-auto px-4">
            <h2 className="pixel-font text-lg text-cyan-400 mb-3 text-center leading-tight tracking-wide">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ SYSTEM_DIAGNOSTICS.EXE ]
            </h2>
            
            <div className="space-y-3">
              {/* Lessons Unlocked */}
              <div className="mobile-flat-card p-3">
                <h3 className="pixel-font text-cyan-400 text-sm mb-3 mobile-flat-card p-2 leading-tight tracking-wide">
                  [ LESSONS_UNLOCKED ]
                </h3>
                <div className="space-y-2">
                  {takeaways.map((takeaway, index) => (
                    <div key={index} className="flex items-start space-x-2 mobile-flat-card p-2">
                      <span className="font-mono text-sm mt-1">{takeaway.split(' ')[0]}</span>
                      <span className="font-mono text-gray-300 text-xs leading-relaxed">{takeaway.substring(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Future Features */}
              <div className="mobile-flat-card p-3">
                <h3 className="pixel-font text-purple-400 text-sm mb-3 mobile-flat-card p-2 leading-tight tracking-wide">
                  [ FUTURE_PATCH_NOTES ]
                </h3>
                <div className="space-y-2">
                  {futureFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-2 mobile-flat-card p-2">
                      <span className="text-purple-400 font-mono text-xs mt-1">▸</span>
                      <span className="font-mono text-gray-300 text-xs leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. FOOTER_NAV.EXE */}
        <section className="py-2 px-4 relative" data-section="footer">
          <div className="w-full max-w-screen-sm mx-auto px-4 text-center">
            <div className="flex flex-col space-y-2 w-full">
              <Link 
                to="/#work"
                className="pixel-button-enhanced w-full py-2 px-4 flex items-center justify-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300"
                aria-label="Back to projects"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK_TO_WORK</span>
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
                  <span className="pixel-font text-xs text-green-400">MISSION_STATUS: COMPLETE</span>
                </div>
                <div className="pixel-font text-xs text-gray-400">
                  finwise.exe v2023.1
                </div>
              </div>
              <div className="mt-2 font-mono text-gray-400 text-xs text-center leading-relaxed">
                © 2024 SEBIN MANGALAN • FINWISE PERSONAL PROJECT CASE STUDY
                <span className="animate-blink-cursor ml-2">_</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default FinwiseCaseStudy;