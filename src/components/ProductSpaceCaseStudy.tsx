import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Users, TrendingUp, CheckCircle, AlertTriangle, BarChart3, Shield, Zap, Target, ExternalLink, Mail, Calendar, MapPin, Award, Monitor, Palette, Code, DollarSign, PieChart, LineChart, Navigation, Brain, Gamepad2, Focus, Smartphone, Heart, Star, Cpu, Eye, MessageCircle, Home, Layout, Layers, Search, MousePointer, Sparkles } from 'lucide-react';

const ProductSpaceCaseStudy: React.FC = () => {
  const [skillsAnimated, setSkillsAnimated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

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
  const systemAuditIssues = [
    { 
      icon: '🔍', 
      title: 'ENTRY_POINT_NOT_FOUND', 
      description: 'Weak visual hierarchy with no clear headline or primary CTA',
      severity: 'CRITICAL'
    },
    { 
      icon: '🎯', 
      title: 'CTA_OVERLOAD', 
      description: 'Multiple competing calls-to-action confusing user intent',
      severity: 'HIGH'
    },
    { 
      icon: '🔄', 
      title: 'USER_FLOW_BROKEN', 
      description: 'Disconnected content blocks requiring excessive scroll',
      severity: 'MEDIUM'
    },
    { 
      icon: '📢', 
      title: 'VISUAL_NOISE', 
      description: 'Generic hero section lacking brand personality and focus',
      severity: 'HIGH'
    }
  ];

  const competitorInsights = [
    {
      name: 'GROWTHSCHOOL',
      strength: 'NARRATIVE LAYOUT',
      description: 'Strong hero positioning with clear mentor credibility',
      icon: '📚',
      color: 'border-cyan-400'
    },
    {
      name: 'AIRTRIBE',
      strength: 'CLEAN STRUCTURE',
      description: 'Excellent mobile spacing and content hierarchy',
      icon: '🏗️',
      color: 'border-purple-400'
    },
    {
      name: 'UPRAISED',
      strength: 'VALUE PROPOSITION',
      description: 'Powerful messaging above the fold with clean visuals',
      icon: '⚡',
      color: 'border-green-400'
    }
  ];

  const designHighlights = [
    {
      feature: 'HERO.VIEW.EXE',
      subtitle: 'COMMAND CENTER',
      description: 'Bold headline, clear value prop, and primary CTA above the fold',
      icon: '🎯',
      color: 'border-cyan-400'
    },
    {
      feature: 'MENTOR.CARDS.EXE',
      subtitle: 'CREDIBILITY MATRIX',
      description: 'Modular mentor showcase with expertise and social proof',
      icon: '👥',
      color: 'border-purple-400'
    },
    {
      feature: 'CALL_TO_ACTION.EXE',
      subtitle: 'CONVERSION POINTS',
      description: 'Strategic CTA placement at key decision moments',
      icon: '🚀',
      color: 'border-green-400'
    },
    {
      feature: 'MOBILE.RESPONSIVE.EXE',
      subtitle: 'ADAPTIVE INTERFACE',
      description: 'Mobile-first layout with accessible touch targets',
      icon: '📱',
      color: 'border-yellow-400'
    }
  ];

  const uxDecisions = [
    '🎯 Clear button hierarchy: Primary CTA (top) → Secondary (middle) → Tertiary (footer)',
    '💬 Testimonials positioned near conversion points for maximum impact',
    '🎨 Simplified icons and visuals for faster cognitive processing',
    '♿ WCAG AA color contrast compliance for accessibility',
    '📏 48px minimum tap targets for mobile usability',
    '🎭 Minimal motion design for sensory-friendly experience'
  ];

  const futureExplorations = [
    'A/B test mentor-first vs outcome-first hero layouts',
    'Interactive module-based homepage with personalization',
    'Micro-interactions for enhanced engagement',
    'Progressive web app features for mobile users',
    'AI-powered course recommendations'
  ];

  // Loading Screen Component
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="pixel-card-enhanced border-green-400 p-8 bg-slate-900/90">
            <div className="space-y-6">
              <div className="pixel-font text-green-400 text-xl mb-8">
                [ PRODUCT_SPACE.LOADING... ]
              </div>
              
              <div className="space-y-4 font-mono text-gray-300">
                <div className="typing-animation" style={{ animationDelay: '0.5s' }}>
                  ACCESSING_DESIGN_FILES.EXE
                </div>
                <div className="typing-animation" style={{ animationDelay: '1s' }}>
                  BOOTING_REDESIGN_UI...
                </div>
                <div className="typing-animation text-green-400" style={{ animationDelay: '1.5s' }}>
                  CASE FILE READY ✅
                </div>
              </div>
              
              {/* Loading Bar */}
              <div className="mt-8">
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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b-2 border-green-400/30">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="pixel-font text-green-400 text-lg pixel-cursor hover:text-cyan-400 transition-colors">
              <img 
                src="/kindpng_6758232.png" 
                alt="Favicon" 
                className="w-4 h-4 md:w-6 md:h-6 inline-block mr-2 rounded-full"
                style={{ 
                  imageRendering: 'auto',
                  filter: 'contrast(1.3) brightness(1.2) saturate(1.1)',
                  WebkitFilter: 'contrast(1.3) brightness(1.2) saturate(1.1)',
                  objectFit: 'cover'
                }}
              />
              <span className="text-purple-400 animate-blink-cursor">{'>'}</span> 
              <span className="ml-1">DESIGN.EXE</span>
            </Link>

            <Link 
              to="/#work"
              className="pixel-button-enhanced flex items-center space-x-2 pixel-cursor no-underline transition-all duration-300"
              aria-label="Back to work section"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>BACK_TO_WORK</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-24">
        {/* 1. CASE_HEADER */}
        <section className="py-16 px-6" data-section="hero">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('hero') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-green-400 bg-slate-900/80 border border-green-400 px-2 py-1 animate-fade-in">
                [ MODULE_01.DEPLOYED ✅ ]
              </div>
            )}
            {/* System Access Header */}
            <div className="pixel-card-enhanced border-green-400 p-6 mb-12">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-3 h-3 bg-green-400 blink"></div>
                <span className="pixel-font text-green-400 text-sm">[ CASE_FILE_005.LOADED ]</span>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">PROJECT:</span>
                      <span className="text-white">PRODUCT.SPACE.REDESIGN.EXE</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">CLASSIFICATION:</span>
                      <span className="text-white">DESIGN ASSIGNMENT</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">ROLE:</span>
                      <span className="text-white">PRODUCT DESIGNER</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">DURATION:</span>
                      <span className="text-white">1 WEEK</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">STATUS:</span>
                      <span className="text-green-400">RECOMMENDATION: APPROVED ✅</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="pixel-font text-purple-400 text-sm bg-slate-800 border border-purple-400 px-4 py-2">
                    [ TACTICAL_MISSION_LOG ]
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mb-12">
              <h1 className="pixel-font text-4xl md:text-6xl mb-6 text-cyan-400">
                PRODUCT.SPACE.REDESIGN.EXE
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4 font-mono">
                2024 · DESIGN ASSIGNMENT · HOMEPAGE UX/UI
              </p>
              
              <div className="max-w-3xl mx-auto mb-12">
                <p className="font-mono text-gray-300 text-lg leading-relaxed bg-slate-800/30 border border-gray-600 p-6">
                  A user-first redesign of The Product Space's homepage — focused on hierarchy, 
                  clarity, and modern design language for improved conversion and user experience.
                </p>
              </div>
            </div>

            {/* Hero Image with Blueprint Style */}
            <div className="pixel-card-enhanced border-cyan-400 overflow-hidden">
              <div className="relative">
                <div className="h-80 md:h-96 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4 animate-float">🏠</div>
                    <div className="pixel-font text-cyan-400 text-xl">HOMEPAGE_BEFORE_AFTER.PNG</div>
                    <div className="font-mono text-gray-400 text-sm mt-2">[ BLUEPRINT_COMPARISON_PLACEHOLDER ]</div>
                  </div>
                </div>
                {/* Blueprint Frame Corners */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-400/50"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400/50"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-400/50"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-400/50"></div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8">
              <button 
                className="pixel-button-enhanced flex items-center space-x-2 pixel-cursor transition-all duration-300"
                aria-label="View before and after"
                onClick={() => window.open('https://theproductspace.in/', '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
                <span>VIEW_BEFORE_AFTER</span>
              </button>
              
              <Link 
                to="/#work"
                className="pixel-button-secondary flex items-center space-x-2 pixel-cursor no-underline transition-all duration-300"
                aria-label="Back to projects"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK_TO_WORK</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 2. MISSION_BRIEF.EXE */}
        <section className="py-16 px-6 relative" data-section="mission">
          <div className="container mx-auto max-w-4xl">
            {visibleSections.has('mission') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-cyan-400 bg-slate-900/80 border border-cyan-400 px-2 py-1 animate-fade-in">
                [ MODULE_02.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-cyan-400 mb-8 text-center">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ MISSION_BRIEF.EXE ]
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="pixel-card-enhanced p-8 border-yellow-400">
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4 animate-float">🎯</div>
                  <h3 className="pixel-font text-yellow-400 text-lg">GOAL</h3>
                </div>
                <p className="font-mono text-gray-300 leading-relaxed bg-slate-800/30 border border-gray-600 p-4">
                  Redesign the homepage of The Product Space to create a more engaging, 
                  conversion-focused user experience.
                </p>
              </div>

              <div className="pixel-card-enhanced p-8 border-purple-400">
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4 animate-float">📋</div>
                  <h3 className="pixel-font text-purple-400 text-lg">OBJECTIVE</h3>
                </div>
                <div className="space-y-2 font-mono text-gray-300 text-sm">
                  <div className="bg-slate-800/30 border border-gray-600 p-2">• Improve visual hierarchy</div>
                  <div className="bg-slate-800/30 border border-gray-600 p-2">• Create user-focused layout</div>
                  <div className="bg-slate-800/30 border border-gray-600 p-2">• Modernize design language</div>
                </div>
              </div>

              <div className="pixel-card-enhanced p-8 border-green-400">
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4 animate-float">🏆</div>
                  <h3 className="pixel-font text-green-400 text-lg">OUTCOME</h3>
                </div>
                <p className="font-mono text-gray-300 leading-relaxed bg-slate-800/30 border border-gray-600 p-4">
                  A fresh, scalable homepage that improves clarity and conversion potential.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SYSTEM_AUDIT.EXE */}
        <section className="py-16 px-6 relative" data-section="audit">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('audit') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-red-400 bg-slate-900/80 border border-red-400 px-2 py-1 animate-fade-in">
                [ MODULE_03.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-red-400 mb-12 text-center">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ SYSTEM_AUDIT.EXE ]
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {systemAuditIssues.map((issue, index) => (
                <div key={index} className="pixel-card-enhanced p-6 border-red-400 hover:pixel-glow-subtle transition-all duration-300">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                      {issue.icon}
                    </div>
                    <div className={`pixel-font text-xs px-2 py-1 inline-block ${
                      issue.severity === 'CRITICAL' ? 'bg-red-400 text-black' :
                      issue.severity === 'HIGH' ? 'bg-yellow-400 text-black' :
                      'bg-gray-400 text-black'
                    }`}>
                      {issue.severity}
                    </div>
                  </div>
                  <h3 className="pixel-font text-red-400 text-sm mb-3 text-center">{issue.title}</h3>
                  <p className="font-mono text-gray-300 text-xs leading-relaxed text-center">{issue.description}</p>
                </div>
              ))}
            </div>

            {/* Original Issues Explanation */}
            <div className="pixel-card-enhanced p-8 border-red-400">
              <h3 className="pixel-font text-red-400 text-lg mb-6 bg-slate-800 border border-red-400 p-2">
                [ DIAGNOSTIC_REPORT ]
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-red-400 font-mono text-sm mt-1">⚠️</span>
                  <span className="font-mono text-gray-300 text-base">Weak visual hierarchy — no clear headline or CTA flow</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-red-400 font-mono text-sm mt-1">⚠️</span>
                  <span className="font-mono text-gray-300 text-base">Disconnected content blocks requiring excessive scroll</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-red-400 font-mono text-sm mt-1">⚠️</span>
                  <span className="font-mono text-gray-300 text-base">Generic hero section lacking brand personality</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-red-400 font-mono text-sm mt-1">⚠️</span>
                  <span className="font-mono text-gray-300 text-base">Inconsistent typography and layout patterns</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. INTEL_REPORT.EXE */}
        <section className="py-16 px-6 relative" data-section="intel">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('intel') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-yellow-400 bg-slate-900/80 border border-yellow-400 px-2 py-1 animate-fade-in">
                [ MODULE_04.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-yellow-400 mb-12 text-center">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ INTEL_REPORT.EXE ]
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {competitorInsights.map((competitor, index) => (
                <div key={index} className={`pixel-card-enhanced p-6 ${competitor.color} hover:pixel-glow-subtle transition-all duration-300 hover:scale-105`}>
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2 animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                      {competitor.icon}
                    </div>
                    <h3 className="pixel-font text-white text-sm mb-1">{competitor.name}</h3>
                    <div className="pixel-font text-xs text-gray-400">{competitor.strength}</div>
                  </div>
                  <p className="font-mono text-gray-300 text-xs leading-relaxed text-center">{competitor.description}</p>
                </div>
              ))}
            </div>

            {/* Key Takeaways */}
            <div className="pixel-card-enhanced p-8 border-yellow-400">
              <h3 className="pixel-font text-yellow-400 text-lg mb-6 bg-slate-800 border border-yellow-400 p-2">
                [ KEY_TAKEAWAYS ]
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-yellow-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-base">Communicate value proposition early and clearly</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-yellow-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-base">Use credibility (mentors, logos, testimonials) above the fold</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-yellow-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-base">Prioritize action — simplified structure with strong CTA placement</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. DESIGN_DEPLOY.EXE */}
        <section className="py-16 px-6 relative" data-section="deploy">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('deploy') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-purple-400 bg-slate-900/80 border border-purple-400 px-2 py-1 animate-fade-in">
                [ MODULE_05.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-purple-400 mb-12 text-center">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ DESIGN_DEPLOY.EXE ]
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {designHighlights.map((highlight, index) => (
                <div key={index} className={`pixel-card-enhanced p-6 ${highlight.color} hover:pixel-glow-subtle transition-all duration-300 hover:scale-105`}>
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2 animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                      {highlight.icon}
                    </div>
                    <h3 className="pixel-font text-white text-sm mb-1">{highlight.feature}</h3>
                    <div className="pixel-font text-xs text-gray-400">{highlight.subtitle}</div>
                  </div>
                  <p className="font-mono text-gray-300 text-xs leading-relaxed text-center">{highlight.description}</p>
                </div>
              ))}
            </div>

            {/* Redesign Highlights */}
            <div className="pixel-card-enhanced p-8 border-purple-400">
              <h3 className="pixel-font text-purple-400 text-lg mb-6 bg-slate-800 border border-purple-400 p-2">
                [ REDESIGN_HIGHLIGHTS ]
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-base">Bold hero section with clear headline, value prop, and primary CTA</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-base">Modular section blocks for credibility, mentors, and testimonials</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-base">Reorganized navigation and footer for better content hierarchy</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-gray-300 text-base">Mobile-first responsive layout with accessible touch targets</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. UI_MOCKUPS.EXE */}
        <section className="py-16 px-6 relative" data-section="mockups">
          <div className="container mx-auto max-w-4xl">
            {visibleSections.has('mockups') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-cyan-400 bg-slate-900/80 border border-cyan-400 px-2 py-1 animate-fade-in">
                [ MODULE_06.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-cyan-400 mb-12 text-center">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ UI_MOCKUPS.EXE ]
            </h2>
            
            <div className="space-y-8">
              {['HERO.VIEW.EXE', 'MENTOR.CARDS.EXE', 'CALL_TO_ACTION.EXE'].map((screen, index) => (
                <div key={index} className="pixel-card-enhanced border-cyan-400 overflow-hidden">
                  <div className="p-4 bg-cyan-400/10 border-b border-cyan-400">
                    <div className="pixel-font text-cyan-400 text-sm">{screen}</div>
                  </div>
                  <div className="h-80 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative">
                    <div className="text-center">
                      <div className="text-6xl mb-4 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                        {index === 0 ? '🎯' : index === 1 ? '👥' : '🚀'}
                      </div>
                      <div className="pixel-font text-cyan-400 text-lg">{screen}</div>
                      <div className="font-mono text-gray-400 text-sm mt-2">[ UI_MOCKUP_PLACEHOLDER ]</div>
                    </div>
                    
                    {/* UI Callouts */}
                    <div className="absolute top-4 right-4 bg-slate-900/80 border border-cyan-400 p-2">
                      <div className="pixel-font text-cyan-400 text-xs">
                        {index === 0 ? '→ Clear value proposition above fold' :
                         index === 1 ? '→ Credibility through mentor showcase' :
                         '→ Strategic CTA placement for conversion'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. UX_DECISIONS.EXE */}
        <section className="py-16 px-6 relative" data-section="decisions">
          <div className="container mx-auto max-w-4xl">
            {visibleSections.has('decisions') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-green-400 bg-slate-900/80 border border-green-400 px-2 py-1 animate-fade-in">
                [ MODULE_07.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-green-400 mb-12 text-center">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ UX_DECISIONS.EXE ]
            </h2>
            
            <div className="pixel-card-enhanced p-8 border-green-400">
              <h3 className="pixel-font text-green-400 text-lg mb-6 bg-slate-800 border border-green-400 p-2">
                [ DESIGN_DECISIONS ]
              </h3>
              <div className="space-y-6">
                {uxDecisions.map((decision, index) => (
                  <div key={index} className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                    <span className="font-mono text-lg mt-1">{decision.split(' ')[0]}</span>
                    <span className="font-mono text-gray-300 text-sm leading-relaxed">{decision.substring(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. POST-MISSION.LOG */}
        <section className="py-16 px-6 relative" data-section="post-mission">
          <div className="container mx-auto max-w-4xl">
            {visibleSections.has('post-mission') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-cyan-400 bg-slate-900/80 border border-cyan-400 px-2 py-1 animate-fade-in">
                [ MODULE_08.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-cyan-400 mb-12 text-center">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ POST-MISSION.LOG ]
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Lessons Learned */}
              <div className="pixel-card-enhanced p-8 border-cyan-400">
                <h3 className="pixel-font text-cyan-400 text-lg mb-6 bg-slate-800 border border-cyan-400 p-2">
                  [ LESSONS_LEARNED ]
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                    <span className="text-cyan-400 font-mono text-sm mt-1">▸</span>
                    <span className="font-mono text-gray-300 text-sm">Strong layout improves clarity more than adding content</span>
                  </div>
                  <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                    <span className="text-cyan-400 font-mono text-sm mt-1">▸</span>
                    <span className="font-mono text-gray-300 text-sm">Even assignment projects deserve narrative and rationale</span>
                  </div>
                </div>
              </div>

              {/* Future Exploration */}
              <div className="pixel-card-enhanced p-8 border-purple-400">
                <h3 className="pixel-font text-purple-400 text-lg mb-6 bg-slate-800 border border-purple-400 p-2">
                  [ FUTURE_EXPLORATION ]
                </h3>
                <div className="space-y-4">
                  {futureExplorations.map((exploration, index) => (
                    <div key={index} className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-3">
                      <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                      <span className="font-mono text-gray-300 text-sm">{exploration}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. SYSTEM_FOOTER.EXE */}
        <section className="py-16 px-6 relative" data-section="footer">
          <div className="container mx-auto text-center">
            {visibleSections.has('footer') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-green-400 bg-slate-900/80 border border-green-400 px-2 py-1 animate-fade-in">
                [ MODULE_09.DEPLOYED ✅ ]
              </div>
            )}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link 
                to="/#work"
                className="pixel-button-enhanced flex items-center space-x-2 pixel-cursor no-underline transition-all duration-300"
                aria-label="Back to projects"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK_TO_WORK</span>
              </Link>
              
              <button 
                className="pixel-button-secondary flex items-center space-x-2 pixel-cursor transition-all duration-300"
                aria-label="Contact me"
                onClick={() => window.location.href = '#contact'}
              >
                <Mail className="w-4 h-4" />
                <span>CONTACT_ME</span>
              </button>
            </div>
          </div>
        </section>

        {/* Terminal Footer */}
        <footer className="py-8 px-6 border-t-2 border-gray-700 bg-slate-800/30 backdrop-blur-sm">
          <div className="container mx-auto">
            <div className="pixel-card-enhanced p-6 border-green-400 bg-slate-900/80">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-green-400 blink"></div>
                  <span className="pixel-font text-xs text-green-400">RECOMMENDATION: APPROVED ✅</span>
                </div>
                <div className="pixel-font text-xs text-gray-400">
                  design.exe v2024.1
                </div>
              </div>
              <div className="mt-4 font-mono text-gray-400 text-sm text-center">
                © 2024 SEBIN MANGALAN • THE PRODUCT SPACE HOMEPAGE REDESIGN
                <span className="animate-blink-cursor ml-2">_</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default ProductSpaceCaseStudy;