import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Users, TrendingUp, CheckCircle, AlertTriangle, BarChart3, Shield, Zap, Target, ExternalLink, Mail, Calendar, MapPin, Award, Monitor, Palette, Code, DollarSign, PieChart, LineChart, Navigation, Brain, Gamepad2, Focus, Smartphone, Heart, Star, Cpu, Eye, MessageCircle, Anchor, Ship, Compass, FileText, Settings, Activity } from 'lucide-react';

const NauticaCoreCaseStudy: React.FC = () => {
  const [skillsAnimated, setSkillsAnimated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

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

  // Hero carousel effect
  useEffect(() => {
    const heroSlides = [
      "Fleet Certification Made Simple",
      "Streamlined Operator Workflows",
      "Real-time Compliance Tracking"
    ];
    
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const heroTaglines = [
    "Fleet Certification Made Simple",
    "Streamlined Operator Workflows", 
    "Real-time Compliance Tracking"
  ];

  const systemAuditIssues = [
    { 
      icon: <FileText className="w-8 h-8" />, 
      title: 'NESTED NAVIGATION', 
      description: 'Legacy menus buried critical functions 3-4 levels deep',
      severity: 'CRITICAL'
    },
    { 
      icon: <AlertTriangle className="w-8 h-8" />, 
      title: 'OPERATOR CONFUSION', 
      description: 'Ambiguous labels and unclear task priorities',
      severity: 'HIGH'
    },
    { 
      icon: <Activity className="w-8 h-8" />, 
      title: 'REDUNDANT MODULES', 
      description: 'Duplicate functions scattered across different sections',
      severity: 'MEDIUM'
    },
    { 
      icon: <Eye className="w-8 h-8" />, 
      title: 'POOR TASK VISIBILITY', 
      description: 'No clear indication of progress or next steps',
      severity: 'CRITICAL'
    }
  ];

  const newIAStructure = [
    {
      zone: 'DASHBOARD',
      subtitle: 'MISSION CONTROL',
      description: 'Real-time fleet status with progress tracker and critical alerts',
      icon: <Ship className="w-8 h-8" />,
      color: 'border-cyan-400'
    },
    {
      zone: 'TASKS',
      subtitle: 'OPERATION CENTER',
      description: 'Prioritized task list with due dates and completion status',
      icon: <CheckCircle className="w-8 h-8" />,
      color: 'border-purple-400'
    },
    {
      zone: 'CERTIFICATION',
      subtitle: 'TRAINING HUB',
      description: 'Certification modules with visual hierarchy and timeline',
      icon: <Award className="w-8 h-8" />,
      color: 'border-green-400'
    },
    {
      zone: 'FLEET',
      subtitle: 'VESSEL REGISTRY',
      description: 'Individual vessel management with compliance tracking',
      icon: <Anchor className="w-8 h-8" />,
      color: 'border-yellow-400'
    },
    {
      zone: 'REPORTS',
      subtitle: 'ANALYTICS DECK',
      description: 'Performance insights and compliance reporting',
      icon: <BarChart3 className="w-8 h-8" />,
      color: 'border-red-400'
    }
  ];

  const timeline = [
    { 
      week: 'Week 1', 
      icon: <Compass className="w-6 h-6" />, 
      label: 'SYSTEM AUDIT', 
      summary: 'Legacy system analysis, operator interviews, pain point mapping',
      responsible: 'UX RESEARCHER + DESIGNER'
    },
    { 
      week: 'Week 2', 
      icon: <Navigation className="w-6 h-6" />, 
      label: 'IA REMAP', 
      summary: 'Information architecture restructure and user flow optimization',
      responsible: 'UX DESIGNER + ARCHITECT'
    },
    { 
      week: 'Week 3', 
      icon: <Palette className="w-6 h-6" />, 
      label: 'UI REDESIGN', 
      summary: 'Visual design system, component library, prototype development',
      responsible: 'UI DESIGNER + PROTOTYPER'
    },
    { 
      week: 'Week 4', 
      icon: <Users className="w-6 h-6" />, 
      label: 'USER TESTING', 
      summary: 'Operator feedback sessions, usability testing, refinements',
      responsible: 'UX RESEARCHER + DESIGNER'
    },
    { 
      week: 'Week 5', 
      icon: <Zap className="w-6 h-6" />, 
      label: 'DEPLOYMENT', 
      summary: 'Final polish, documentation, system handoff',
      responsible: 'FULL TEAM + STAKEHOLDERS'
    }
  ];

  const uiSections = [
    {
      title: 'LEGACY CERTIFICATION PANEL',
      subtitle: 'PRE_REBUILD',
      description: 'Cluttered interface with buried certification progress',
      mockup: 'LEGACY_CERT_PANEL.PNG',
      caption: 'Original system: operators struggled to find certification deadlines'
    },
    {
      title: 'OPERATOR WORKFLOW UI',
      subtitle: 'REIMAGINED_UI', 
      description: 'Streamlined task-focused interface with clear priorities',
      mockup: 'OPERATOR_WORKFLOW.PNG',
      caption: 'New design: task completion becomes intuitive and efficient'
    },
    {
      title: 'CERTIFICATION TIMELINE',
      subtitle: 'UI_SYSTEM_COMPONENTS',
      description: 'Visual progress tracking with milestone indicators',
      mockup: 'CERT_TIMELINE.PNG',
      caption: 'Component system: modular certification tracking interface'
    },
    {
      title: 'FLEET COMPLIANCE DASHBOARD',
      subtitle: 'UI_SYSTEM_COMPONENTS',
      description: 'Real-time compliance status across entire fleet',
      mockup: 'FLEET_DASHBOARD.PNG',
      caption: 'Dashboard view: at-a-glance fleet certification status'
    },
    {
      title: 'MOBILE OPERATOR INTERFACE',
      subtitle: 'REIMAGINED_UI',
      description: 'Touch-optimized interface for on-deck operations',
      mockup: 'MOBILE_INTERFACE.PNG',
      caption: 'Mobile design: certification access from anywhere on the vessel'
    }
  ];

  const results = [
    { metric: '60%', description: 'Faster task onboarding', icon: <Clock className="w-6 h-6" /> },
    { metric: '2x', description: 'Increase in certification completions', icon: <Award className="w-6 h-6" /> },
    { metric: '85%', description: 'Improved operator satisfaction', icon: <Heart className="w-6 h-6" /> },
    { metric: '★★★★★', description: 'Client satisfaction rating', icon: <Star className="w-6 h-6" /> }
  ];

  const takeaways = [
    'Operators prefer direct, checklist-style navigation over complex hierarchies',
    'Renaming modules with clear, action-oriented labels boosted comprehension by 40%',
    'Mobile-first approach was crucial for on-deck operators accessing the system',
    'Task prioritization became the key to reducing cognitive load'
  ];

  const futureFeatures = [
    'Gamification system for training badges and achievements',
    'Mobile companion app for on-deck operations',
    'AI-powered compliance alerts and recommendations',
    'Real-time vessel tracking integration',
    'Collaborative crew management tools'
  ];

  // Loading Screen Component
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="pixel-card-enhanced border-cyan-400 p-8 bg-slate-900/90">
            <div className="space-y-6">
              <div className="pixel-font text-cyan-400 text-xl mb-8">
                [ CASE_FILE.LOADING... ]
              </div>
              
              <div className="space-y-4 font-mono text-gray-300">
                <div className="typing-animation" style={{ animationDelay: '0.5s' }}>
                  ACCESSING_NAUTICACORE.EXE
                </div>
                <div className="typing-animation" style={{ animationDelay: '1s' }}>
                  BOOTING_CASE_UI...
                </div>
                <div className="typing-animation text-green-400" style={{ animationDelay: '1.5s' }}>
                  ACCESS GRANTED ✅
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
            <Link to="/" className="pixel-font text-green-400 text-lg pixel-cursor hover:text-cyan-400 transition-colors focus-ring">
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
              className="btn-secondary flex items-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300"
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
              <div className="absolute top-4 right-4 pixel-font text-xs text-cyan-400 bg-slate-900/80 border border-cyan-400 px-2 py-1 animate-fade-in">
                [ MODULE_01.DEPLOYED ✅ ]
              </div>
            )}
            {/* System Access Header */}
            <div className="pixel-card-enhanced border-green-400 p-6 mb-12 hover:pixel-glow-subtle transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-3 h-3 bg-green-400 blink"></div>
                <span className="pixel-font text-green-400 text-sm">[ TACTICAL_DOSSIER_ACCESSED ]</span>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">PROJECT:</span>
                      <span className="text-white font-bold">NAUTICACORE.REBUILD.EXE</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">CLASSIFICATION:</span>
                      <span className="text-white">UX/UI + IA OVERHAUL</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">CLIENT:</span>
                      <span className="text-white">NAUTICACORE</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">DURATION:</span>
                      <span className="text-white">5 WEEKS, 2024</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">MISSION_STATUS:</span>
                      <span className="text-green-400 font-bold">DEPLOYED</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="pixel-font text-purple-400 text-sm bg-slate-800 border border-purple-400 px-4 py-2">
                    [ CASE_FILE_003.LOADED ]
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mb-12">
              <h1 className="pixel-font text-4xl md:text-6xl mb-6 text-cyan-400 font-bold">
                NAUTICACORE.REBUILD.EXE
              </h1>
              <p className="text-xl md:text-2xl text-high-contrast mb-4 font-mono font-bold">
                2024 · UX/UI + IA OVERHAUL · CERTIFICATION SYSTEM
              </p>
              
              {/* Animated Hero Tagline */}
              <div className="mb-8">
                <div className="pixel-card-enhanced border-purple-400 p-4 bg-slate-800/50 inline-block">
                  <div className="pixel-font text-lg text-purple-400 animate-simple-fade-up">
                    {heroTaglines[currentHeroSlide]}
                  </div>
                </div>
              </div>
              
              <div className="max-w-3xl mx-auto mb-12">
                <p className="font-mono text-high-contrast text-lg leading-relaxed bg-slate-800/30 border border-gray-600 p-6">
                  Transforming a dated fleet management system into a focused certification portal 
                  for smoother operator onboarding and compliance tracking.
                </p>
              </div>
            </div>

            {/* Hero Image with Blueprint Style */}
            <div className="pixel-card-enhanced border-cyan-400 overflow-hidden hover:pixel-glow-subtle transition-all duration-300">
              <div className="relative">
                <div className="h-80 md:h-96 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4 animate-float">
                      <Anchor className="w-16 h-16 mx-auto text-cyan-400" />
                    </div>
                    <div className="pixel-font text-cyan-400 text-xl font-bold">FLEET_PORTAL_BEFORE_AFTER.PNG</div>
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
            <h2 className="pixel-font text-2xl text-cyan-400 mb-8 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ MISSION_BRIEF.EXE ]
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="pixel-card-enhanced p-8 border-red-400 hover:pixel-glow-subtle transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4 animate-float">
                    <AlertTriangle className="w-10 h-10 text-red-400" />
                  </div>
                  <h3 className="pixel-font text-red-400 text-lg font-bold">SYSTEM FAILURE</h3>
                </div>
                <p className="font-mono text-high-contrast leading-relaxed bg-slate-800/30 border border-gray-600 p-4">
                  The legacy system was outdated, cluttered, and confusing for operators. 
                  Critical certification progress was buried under layers of navigation, 
                  causing delays and compliance issues across the fleet.
                </p>
              </div>

              <div className="pixel-card-enhanced p-8 border-green-400 hover:pixel-glow-subtle transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4 animate-float">
                    <Target className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="pixel-font text-green-400 text-lg font-bold">MISSION OBJECTIVE</h3>
                </div>
                <p className="font-mono text-high-contrast leading-relaxed bg-slate-800/30 border border-gray-600 p-4">
                  Simplify, re-architect, and design a clean interface focused on task completion, 
                  certification timelines, and real-time compliance tracking. Make operator 
                  workflows feel intuitive and efficient.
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
            <h2 className="pixel-font text-2xl text-red-400 mb-12 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ SYSTEM_AUDIT.EXE ]
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {systemAuditIssues.map((issue, index) => (
                <div key={index} className="pixel-card-enhanced p-6 border-red-400 hover:pixel-glow-subtle transition-all duration-300 hover-scale">
                  <div className="text-center mb-4">
                    <div className="text-red-400 mb-2 animate-float flex justify-center" style={{ animationDelay: `${index * 0.2}s` }}>
                      {issue.icon}
                    </div>
                    <div className={`pixel-font text-xs px-2 py-1 inline-block font-bold ${
                      issue.severity === 'CRITICAL' ? 'bg-red-400 text-black' :
                      issue.severity === 'HIGH' ? 'bg-yellow-400 text-black' :
                      'bg-gray-400 text-black'
                    }`}>
                      {issue.severity}
                    </div>
                  </div>
                  <h3 className="pixel-font text-red-400 text-sm mb-3 text-center font-bold">{issue.title}</h3>
                  <p className="font-mono text-high-contrast text-xs leading-relaxed text-center">{issue.description}</p>
                </div>
              ))}
            </div>

            {/* Legacy System Screenshot */}
            <div className="pixel-card-enhanced border-red-400 overflow-hidden hover:pixel-glow-subtle transition-all duration-300">
              <div className="p-4 bg-red-400/10 border-b border-red-400">
                <div className="pixel-font text-red-400 text-sm font-bold">⚠️ LEGACY_SYSTEM.EXE</div>
                <div className="font-mono text-xs text-gray-400 mt-1">Original cluttered interface with buried navigation</div>
              </div>
              <div className="h-64 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative">
                <div className="text-center">
                  <div className="text-4xl mb-2">
                    <FileText className="w-12 h-12 mx-auto text-red-400" />
                  </div>
                  <div className="pixel-font text-red-400 text-sm font-bold">UI_OVERLOAD_DETECTED.PNG</div>
                  <div className="font-mono text-gray-500 text-xs mt-2">[ LEGACY_INTERFACE_PLACEHOLDER ]</div>
                </div>
                
                {/* Glitchy overlay effect */}
                <div className="absolute inset-0 bg-red-400/5 opacity-50"></div>
                <div className="absolute top-2 left-2 pixel-font text-red-400 text-xs bg-slate-900/80 border border-red-400 px-2 py-1">
                  ERROR: NAVIGATION_OVERFLOW
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. INFORMATION_REMAP.EXE */}
        <section className="py-16 px-6 relative" data-section="remap">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('remap') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-purple-400 bg-slate-900/80 border border-purple-400 px-2 py-1 animate-fade-in">
                [ MODULE_04.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-purple-400 mb-12 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ INFORMATION_REMAP.EXE ]
            </h2>
            
            {/* Sitemap Blueprint */}
            <div className="pixel-card-enhanced border-purple-400 overflow-hidden mb-8 hover:pixel-glow-subtle transition-all duration-300">
              <div className="p-4 bg-purple-400/10 border-b border-purple-400">
                <div className="pixel-font text-purple-400 text-sm font-bold">NAVIGATION_BLUEPRINT.EXE</div>
                <div className="font-mono text-xs text-gray-400 mt-1">Restructured information architecture for operator efficiency</div>
              </div>
              <div className="h-64 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">
                    <Navigation className="w-12 h-12 mx-auto text-purple-400" />
                  </div>
                  <div className="pixel-font text-purple-400 text-sm font-bold">NAVIGATION_BLUEPRINT.PNG</div>
                  <div className="font-mono text-gray-500 text-xs mt-2">[ SITEMAP_DIAGRAM_PLACEHOLDER ]</div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newIAStructure.map((zone, index) => (
                <div key={index} className={`pixel-card-enhanced p-6 ${zone.color} hover:pixel-glow-subtle transition-all duration-300 hover-scale`}>
                  <div className="text-center mb-4">
                    <div className="text-white mb-2 animate-float flex justify-center" style={{ animationDelay: `${index * 0.3}s` }}>
                      {zone.icon}
                    </div>
                    <h3 className="pixel-font text-white text-sm mb-1 font-bold">{zone.zone}</h3>
                    <div className="pixel-font text-xs text-gray-400">{zone.subtitle}</div>
                  </div>
                  <p className="font-mono text-high-contrast text-xs leading-relaxed text-center">{zone.description}</p>
                </div>
              ))}
            </div>

            {/* User Flow Improvements */}
            <div className="mt-12 pixel-card-enhanced p-8 border-purple-400 hover:pixel-glow-subtle transition-all duration-300">
              <h3 className="pixel-font text-purple-400 text-lg mb-6 bg-slate-800 border border-purple-400 p-2 font-bold">
                [ FLOW_OPTIMIZATION ]
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-high-contrast text-base">Reduced decision points from 12 to 3 in primary user journey</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-high-contrast text-base">Focused user journey: Dashboard → Tasks → Certification Timeline</span>
                </div>
                <div className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                  <span className="font-mono text-high-contrast text-base">Eliminated redundant navigation paths and consolidated related functions</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Vertical Gantt Timeline */}
        <section className="py-16 px-6 relative" data-section="timeline">
          <div className="container mx-auto max-w-4xl">
            {visibleSections.has('timeline') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-yellow-400 bg-slate-900/80 border border-yellow-400 px-2 py-1 animate-fade-in">
                [ MODULE_05.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-yellow-400 mb-12 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ DEPLOYMENT_TIMELINE ]
            </h2>
            
            {/* Vertical Gantt-style Timeline */}
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-yellow-400"></div>
              
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className="relative pl-20">
                    {/* Timeline Dot */}
                    <div className="absolute left-6 top-6 w-6 h-6 bg-yellow-400 border-4 border-slate-900 flex items-center justify-center animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                      <div className="text-slate-900 text-xs">
                        {item.icon}
                      </div>
                    </div>
                    
                    {/* Milestone Card */}
                    <div className="pixel-card-enhanced p-6 border-yellow-400 hover:pixel-glow-subtle transition-all duration-300 hover-scale">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="pixel-font text-yellow-400 text-lg font-bold">{item.week}</h3>
                          <h4 className="pixel-font text-white text-sm mb-2">{item.label}</h4>
                          <p className="font-mono text-high-contrast text-sm leading-relaxed">{item.summary}</p>
                        </div>
                        <div className="text-right">
                          <div className="pixel-font text-xs text-gray-400 bg-slate-800 border border-gray-600 px-2 py-1">
                            MILESTONE {index + 1}
                          </div>
                        </div>
                      </div>
                      
                      {/* Responsible Role */}
                      <div className="border-t border-gray-600 pt-4">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-cyan-400" />
                          <span className="pixel-font text-xs text-cyan-400">RESPONSIBLE:</span>
                          <span className="font-mono text-xs text-high-contrast">{item.responsible}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. UI_SYSTEM_DEPLOYED */}
        <section className="py-16 px-6 relative" data-section="ui">
          <div className="container mx-auto max-w-4xl">
            {visibleSections.has('ui') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-cyan-400 bg-slate-900/80 border border-cyan-400 px-2 py-1 animate-fade-in">
                [ MODULE_06.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-cyan-400 mb-12 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ UI_SYSTEM_DEPLOYED ]
            </h2>
            
            <div className="space-y-8">
              {uiSections.map((section, index) => (
                <div key={index} className="pixel-card-enhanced border-cyan-400 overflow-hidden hover:pixel-glow-subtle transition-all duration-300 hover-scale">
                  <div className="p-4 bg-cyan-400/10 border-b border-cyan-400">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="pixel-font text-cyan-400 text-sm font-bold">{section.title}</div>
                        <div className="pixel-font text-xs text-gray-400 mt-1">{section.subtitle}</div>
                      </div>
                      <div className="pixel-font text-xs text-cyan-400 bg-slate-800 border border-cyan-400 px-2 py-1">
                        {section.mockup}
                      </div>
                    </div>
                  </div>
                  <div className="h-80 bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative">
                    <div className="text-center">
                      <div className="text-6xl mb-4 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                        {index === 0 ? <FileText className="w-16 h-16 mx-auto text-red-400" /> :
                         index === 1 ? <CheckCircle className="w-16 h-16 mx-auto text-green-400" /> :
                         index === 2 ? <Award className="w-16 h-16 mx-auto text-yellow-400" /> :
                         index === 3 ? <BarChart3 className="w-16 h-16 mx-auto text-purple-400" /> :
                         <Smartphone className="w-16 h-16 mx-auto text-cyan-400" />}
                      </div>
                      <div className="pixel-font text-cyan-400 text-lg font-bold">{section.mockup}</div>
                      <div className="font-mono text-gray-400 text-sm mt-2">[ UI_MOCKUP_PLACEHOLDER ]</div>
                    </div>
                    
                    {/* UI Callouts */}
                    <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 border border-cyan-400 p-3">
                      <div className="pixel-font text-cyan-400 text-xs font-bold mb-1">
                        {section.description}
                      </div>
                      <div className="font-mono text-gray-300 text-xs">
                        {section.caption}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. UX_GAINS.EXE */}
        <section className="py-16 px-6 relative" data-section="gains">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('gains') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-green-400 bg-slate-900/80 border border-green-400 px-2 py-1 animate-fade-in">
                [ MODULE_07.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-green-400 mb-12 text-center font-bold">
              <span className="text-yellow-400 animate-blink-cursor">{'>'}</span> [ UX_GAINS.EXE ]
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {results.map((result, index) => (
                <div key={index} className="pixel-card-enhanced p-6 border-green-400 hover:pixel-glow-subtle transition-all duration-300 text-center hover-scale">
                  <div className="text-green-400 mb-4 flex justify-center">
                    {result.icon}
                  </div>
                  <div className="pixel-font text-2xl text-white mb-2 font-bold">{result.metric}</div>
                  <p className="font-mono text-high-contrast text-xs">{result.description}</p>
                </div>
              ))}
            </div>

            {/* Additional Results */}
            <div className="pixel-card-enhanced p-8 border-green-400 text-center hover:pixel-glow-subtle transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="font-mono text-high-contrast">Streamlined operator onboarding process</span>
                </div>
                <div className="flex items-center justify-center space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="font-mono text-high-contrast">Reduced training time for new fleet operators</span>
                </div>
                <div className="flex items-center justify-center space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="font-mono text-high-contrast">Improved compliance tracking accuracy</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. DEV_NOTES.EXE */}
        <section className="py-16 px-6 relative" data-section="notes">
          <div className="container mx-auto max-w-4xl">
            {visibleSections.has('notes') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-cyan-400 bg-slate-900/80 border border-cyan-400 px-2 py-1 animate-fade-in">
                [ MODULE_08.DEPLOYED ✅ ]
              </div>
            )}
            <h2 className="pixel-font text-2xl text-cyan-400 mb-12 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span> [ DEV_NOTES.EXE ]
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Lessons Learned */}
              <div className="pixel-card-enhanced p-8 border-cyan-400 hover:pixel-glow-subtle transition-all duration-300">
                <h3 className="pixel-font text-cyan-400 text-lg mb-6 bg-slate-800 border border-cyan-400 p-2 font-bold">
                  [ LESSONS_LEARNED ]
                </h3>
                <div className="space-y-6">
                  {takeaways.map((takeaway, index) => (
                    <div key={index} className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-4">
                      <span className="text-cyan-400 font-mono text-lg mt-1">
                        <Compass className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-high-contrast text-sm leading-relaxed">{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Future Enhancements */}
              <div className="pixel-card-enhanced p-8 border-purple-400 hover:pixel-glow-subtle transition-all duration-300">
                <h3 className="pixel-font text-purple-400 text-lg mb-6 bg-slate-800 border border-purple-400 p-2 font-bold">
                  [ FUTURE_UPGRADES ]
                </h3>
                <div className="space-y-4">
                  {futureFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3 bg-slate-800/50 border border-gray-600 p-3">
                      <span className="text-purple-400 font-mono text-sm mt-1">▸</span>
                      <span className="font-mono text-high-contrast text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FOOTER_NAV.EXE */}
        <section className="py-16 px-6 relative" data-section="footer">
          <div className="container mx-auto text-center">
            {visibleSections.has('footer') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-green-400 bg-slate-900/80 border border-green-400 px-2 py-1 animate-fade-in">
                [ MODULE_09.DEPLOYED ✅ ]
              </div>
            )}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button 
                className="btn-primary flex items-center space-x-2 pixel-cursor focus-ring transition-all duration-300 hover-scale"
                aria-label="View before and after"
                onClick={() => alert('Before/After comparison coming soon!')}
              >
                <ExternalLink className="w-4 h-4" />
                <span>VIEW_BEFORE_AFTER</span>
              </button>
              
              <Link 
                to="/case-study/finwise-rebuild"
                className="btn-secondary flex items-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300 hover-scale"
                aria-label="Next case study"
              >
                <span>NEXT_CASE_STUDY</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link 
                to="/#work"
                className="btn-tertiary flex items-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300"
                aria-label="Back to projects"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>RETURN_TO_WORK_LOG</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Terminal Footer */}
        <footer className="py-8 px-6 border-t-2 border-gray-700 bg-slate-800/30 backdrop-blur-sm">
          <div className="container mx-auto">
            <div className="pixel-card-enhanced p-6 border-green-400 bg-slate-900/80 hover:pixel-glow-subtle transition-all duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-3 h-3 bg-green-400 blink"></div>
                  <span className="pixel-font text-xs text-green-400 font-bold">MISSION_STATUS: DEPLOYED</span>
                </div>
                <div className="pixel-font text-xs text-gray-400">
                  nauticacore.exe v2024.1
                </div>
              </div>
              <div className="mt-4 font-mono text-high-contrast text-sm text-center">
                © 2024 SEBIN MANGALAN • NAUTICACORE FLEET PORTAL REDESIGN
                <span className="animate-blink-cursor ml-2">_</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default NauticaCoreCaseStudy;