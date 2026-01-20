import React, { useState, useEffect } from 'react';
import 'yet-another-react-lightbox/styles.css';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Users,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  Zap,
  Target,
  ExternalLink,
  Award,
  Palette,
  Navigation,
  Smartphone,
  Heart,
  Star,
  Eye,
  Compass,
  FileText,
  Activity,
  LayoutDashboard,
  FilePlus2,
} from 'lucide-react';

const Pier39CaseStudy: React.FC = () => {
  const [skillsAnimated, setSkillsAnimated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    new Set()
  );
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setSkillsAnimated(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(loadingTimer);
  }, []);

  // ✅ Bolt-safe asset helper (works in StackBlitz + Bolt + Vite prod)
  const asset = (path: string) => {
    const base = (import.meta as any)?.env?.BASE_URL ?? '/';
    const normalizedBase = String(base).replace(/\/?$/, '/'); // ensure trailing slash
    const normalizedPath = path.replace(/^\//, ''); // remove leading slash
    return `${normalizedBase}${normalizedPath}`;
  };

  const blueprintImages = [
    {
      src: asset('PIER39_WIREFRAME_2.png'),
      label: 'SYSTEM_IA_HIERARCHY',
      caption:
        'Mapped out a modular information architecture to balance quick campaign actions with deep performance control.',
    },
    {
      src: asset('Pier_39_Dashboard_Setup.png'),
      label: 'CAMPAIGN_SETUP_PATH',
      caption:
        'Step-by-step user journey from dashboard entry to campaign launch, combining validation, AI-assisted targeting, and draft-saving checkpoints.',
    },
    {
      src: asset('Pier_39_Dashboard_Manag.png'),
      label: 'CAMPAIGN_MANAGEMENT_LOOP',
      caption:
        'Post-launch lifecycle with AI-driven suggestions, editing checkpoints, and performance monitoring to keep campaigns optimized in real time.',
    },
    {
      src: asset('PIER39_WIREFRAME_4.png'),
      label: 'PIXEL_COLUMN_LAYOUT',
      caption:
        '24-column layout paired with an 8pt grid for consistent spacing and precise visual alignment across the dashboard.',
    },
    {
      src: asset('PIER39_WIREFRAME_3.png'),
      label: 'PIXEL_ALIGNMENT_ZOOM',
      caption: 'Pixel-perfect component construction for modular scaling.',
    },
  ];

  const interactionLogic = [
    {
      icon: <Zap className="w-6 h-6 text-purple-400" />,
      title: 'AI_RECOMMENDATION_LOGIC',
      subtitle: 'WHEN + WHY SUGGESTIONS APPEAR',
      points: [
        'Recommendations surface only when the system detects actionable impact (e.g., budget too low for target reach, creative underperforming).',
        'Confidence is communicated as High / Medium (not numeric scores) to avoid false precision and maintain trust.',
        'Each recommendation is reversible: users can Apply or Ignore without blocking the campaign flow.',
      ],
    },
    {
      icon: <Target className="w-6 h-6 text-green-400" />,
      title: 'DEFAULTS_VS_OVERRIDES',
      subtitle: 'SMART BY DEFAULT, CONTROL BY CHOICE',
      points: [
        '“Smart” campaign type is the default to reduce setup time for non-technical advertisers.',
        'Manual and A/B paths remain available to preserve autonomy for experienced users.',
        'The system nudges toward best practice, but never prevents user intent.',
      ],
    },
    {
      icon: <Eye className="w-6 h-6 text-cyan-400" />,
      title: 'PROGRESSIVE_DISCLOSURE',
      subtitle: 'COMPLEXITY REVEALED GRADUALLY',
      points: [
        'Campaign setup is broken into 4 steps to prevent early cognitive overload.',
        'High-level choices appear first (objective/type), followed by details (creatives, targeting, bidding).',
        'Review step consolidates everything with fast “Edit” entry points instead of forcing backtracking.',
      ],
    },
    {
      icon: <AlertTriangle className="w-6 h-6 text-yellow-400" />,
      title: 'GUARDRAILS_AND_FEEDBACK',
      subtitle: 'PREVENT BAD INPUT, DON’T PUNISH IT',
      points: [
        'Real-time reach estimates act as feedback loops while adjusting audience + budget.',
        'Budget recommendations provide a safe starting point; users can still enter custom values.',
        'Pre-launch AI audit flags high-impact risks (e.g., budget, copy length) before launch.',
      ],
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-green-400" />,
      title: 'STATE_TRANSITIONS',
      subtitle: 'DRAFT → READY → LIVE',
      points: [
        'Campaign creation supports Save as Draft to reduce drop-off and allow async completion.',
        'Review & Launch acts as the “Ready” gate where final validation happens.',
        'Once Live, the flow transitions into an optimization loop (monitor → act on insights → adjust).',
      ],
    },
  ];

  const edgeCases = [
    {
      title: 'LOW_AI_CONFIDENCE',
      subtitle: 'INSUFFICIENT_SIGNAL',
      icon: <AlertTriangle className="w-6 h-6 text-yellow-400" />,
      behavior: [
        'AI recommendations are suppressed when confidence drops below threshold.',
        'Manual controls are fully unlocked to preserve user autonomy.',
        'System explains why no recommendation is shown instead of failing silently.',
      ],
    },
    {
      title: 'MISSING_CREATIVES',
      subtitle: 'BLOCKED_PROGRESSION',
      icon: <FilePlus2 className="w-6 h-6 text-red-400" />,
      behavior: [
        'Next Step CTA is disabled until at least one creative is selected.',
        'Inline error messaging explains the requirement clearly.',
        'AI image generation is surfaced as a recovery action.',
      ],
    },
    {
      title: 'LOW_BUDGET_RISK',
      subtitle: 'SUBOPTIMAL_REACH',
      icon: <BarChart3 className="w-6 h-6 text-orange-400" />,
      behavior: [
        'System warns when budget is too low for selected audience size.',
        'Suggested budget ranges appear inline without blocking progression.',
        'User can proceed knowingly after acknowledging the risk.',
      ],
    },
    {
      title: 'OVERLY_NARROW_AUDIENCE',
      subtitle: 'LIMITED_SCALE',
      icon: <Users className="w-6 h-6 text-purple-400" />,
      behavior: [
        'Real-time reach estimate visibly drops as filters are applied.',
        'AI suggests broader audience clusters contextually.',
        'No hard validation is applied to avoid over-constraining strategy.',
      ],
    },
    {
      title: 'DRAFT_ABANDONMENT',
      subtitle: 'SESSION_INTERRUPTION',
      icon: <Clock className="w-6 h-6 text-cyan-400" />,
      behavior: [
        'Campaign state is auto-saved at each step.',
        'Returning users see a “Resume Draft” entry point on the dashboard.',
        'Partial configurations are preserved without data loss.',
      ],
    },
  ];

  // ✅ FIXED: all wireframe images now use asset()
  const wireframeScreens = [
    {
      name: 'DASHBOARD_OVERVIEW',
      image: asset('screens/dashboard.png'),
      purpose:
        'Provides advertisers with a high-level overview of campaign performance, highlighting spend, conversions, ROAS, and CTR with AI-driven suggestions for optimization.',
      decisions: [
        'Applied a clean 24-column grid to allow modular scaling across desktop breakpoints.',
        'Surfaced primary KPIs (Spend, Conversions, ROAS, CTR) in top cards for immediate visibility.',
        'Grouped AI Insights separately with confidence indicators (High, Medium) for quick prioritization.',
        "Integrated time filter (Last 30 days) and 'Create Campaign' CTA in the header for quick actions.",
        'Placed performance chart in the center to visualize spend vs. conversions over time.',
        'Added Campaign Snapshot table below to balance granular campaign data with the summary view.',
      ],
    },
    {
      name: 'CAMPAIGN_SETUP_STEP_1',
      image: asset('screens/setup_1.png'),
      purpose:
        'Guides advertisers through the first step of campaign setup—defining name, objective, and duration—while subtly promoting the AI-driven “Smart” campaign mode for effortless optimization.',
      decisions: [
        'Structured a 4-step guided flow to simplify onboarding and make progress visible from the start.',
        'Defaulted to the “Smart” type to nudge adoption of AI-based optimization while retaining manual and A/B options for control.',
        'Applied clear visual hierarchy across input groups for quick scanning and reduced form fatigue.',
        'Embedded contextual tooltips and examples to provide inline learning without breaking focus.',
        'Anchored the ‘Next Step’ CTA at bottom-right to align with reading flow and reinforce forward momentum.',
      ],
    },
    {
      name: 'UPLOAD_CREATIVES',
      image: asset('screens/setup_2.png'),
      purpose:
        'Enables advertisers to upload or generate ad creatives, preview asset performance, and select top-performing visuals using AI recommendations.',
      decisions: [
        'Paired upload and library views side-by-side for immediate access to both new and existing creatives.',
        'Introduced AI image generation option to reduce creative dependency and inspire quick experimentation.',
        'Added performance badges (Top Performer, Low CTR) to help users make data-informed creative selections.',
        'Created a ‘Selected for Campaign’ tray to summarize chosen assets and minimize confusion during upload.',
        'Included contextual creative tips at the bottom for just-in-time learning without leaving the flow.',
      ],
    },
    {
      name: 'BUDGET_AND_TARGETING',
      image: asset('screens/setup_3.png'),
      purpose:
        'Helps advertisers define campaign budget, audience, device preferences, and bidding strategy while using AI-driven suggestions to optimize reach and performance.',
      decisions: [
        'Split the screen into four clear modules (Budget Settings, Audience Targeting, Device & Platform, Optimization Preferences) to mirror the mental stages of media planning.',
        'Surfaced AI Budget Recommendation at the top to guide new advertisers toward high-performing spend levels with one-click adoption.',
        'Grouped audience inputs logically — gender → age → interests → location — to reduce decision friction and ensure clean segmentation.',
        'Integrated auto-optimization toggles so advertisers can delegate targeting and bidding choices to AI without losing control.',
        'Added real-time audience estimates to give immediate feedback on potential reach and encourage iterative adjustments.',
      ],
    },
    {
      name: 'REVIEW_AND_LAUNCH',
      image: asset('screens/setup_4.png'),
      purpose:
        'Provides a complete, editable summary of all campaign inputs along with final AI audit recommendations, enabling advertisers to confidently launch their campaign with full clarity and control.',
      decisions: [
        'Placed AI Campaign Audit at the top so users can address high-impact optimization suggestions before reviewing other details.',
        'Organized the review into modular sections (Campaign Details, Selected Creatives, Budget & Targeting) to mirror the setup flow and make scanning effortless.',
        'Included inline ‘Edit’ links to allow quick corrections without forcing the user to restart or navigate manually.',
        'Visually surfaced performance indicators like “Top Performer” to reinforce creative quality and build confidence before launch.',
        'Added a Campaign Launch Summary panel with start/end dates, reach, and budget to reassure users of what will happen once the campaign goes live.',
      ],
    },
    // ...continue for all 12 (make sure to use asset('screens/...') for each)
  ];

  // ✅ FIXED: guided tour images now use asset()
  const guidedTourScreens = [
    {
      title: 'Welcome Overlay',
      src: asset('screens/wireframes/guided-tour-1.png'),
    },
    {
      title: 'Step-by-step Tooltip',
      src: asset('screens/wireframes/guided-tour-2.png'),
    },
    {
      title: 'Completion Confirmation',
      src: asset('screens/wireframes/guided-tour-3.png'),
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const { src, label, caption } = blueprintImages[currentIndex];

  const prev = () =>
    setCurrentIndex((prevIdx) =>
      prevIdx === 0 ? blueprintImages.length - 1 : prevIdx - 1
    );
  const next = () =>
    setCurrentIndex((prevIdx) =>
      prevIdx === blueprintImages.length - 1 ? 0 : prevIdx + 1
    );

  useEffect(() => {
    if (isLoading) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      const sections = document.querySelectorAll('[data-section]');
      const sectionIds = Array.from(sections)
        .map((section) => section.getAttribute('data-section'))
        .filter(Boolean) as string[];
      setVisibleSections(new Set(sectionIds));
    } else {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('data-section');
            if (sectionId) {
              setVisibleSections((prevSet) => new Set([...prevSet, sectionId]));
              const sectionElement = entry.target as HTMLElement;
              sectionElement.classList.remove('section-hidden');
              sectionElement.classList.add('section-visible');
              sectionElement.classList.add('animate-simple-fade-up');
            }
          }
        });
      }, observerOptions);

      const sections = document.querySelectorAll('[data-section]');
      sections.forEach((section) => {
        section.classList.add('section-hidden');
        observer.observe(section);
      });

      return () => observer.disconnect();
    }
  }, [isLoading]);

  useEffect(() => {
    const heroSlides = [
      'Smarter Ad Campaign Control',
      'Clearer Targeting Insights',
      'Real-Time Ad Performance',
    ];

    const interval = setInterval(() => {
      setCurrentHeroSlide((prevSlide) => (prevSlide + 1) % heroSlides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const heroTaglines = [
    'Smarter Ad Campaign Control',
    'Clearer Targeting Insights',
    'Real-Time Ad Performance',
  ];

  // Loading Screen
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
                <div
                  className="typing-animation"
                  style={{ animationDelay: '0.5s' }}
                >
                  ACCESSING_PIER39.AI.EXE
                </div>
                <div
                  className="typing-animation"
                  style={{ animationDelay: '1s' }}
                >
                  BOOTING_CASE_UI...
                </div>
                <div
                  className="typing-animation text-green-400"
                  style={{ animationDelay: '1.5s' }}
                >
                  ACCESS GRANTED ✅
                </div>
              </div>

              <div className="mt-8">
                <div className="pixel-progress-enhanced">
                  <div className="loading-bar-fill"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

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
          <div
            className="scanline-animation opacity-5"
            style={{ animationDelay: '4s' }}
          ></div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b-2 border-green-400/30">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link
              to="/"
              className="pixel-font text-green-400 text-lg pixel-cursor hover:text-cyan-400 transition-colors focus-ring"
            >
              <img
                // ✅ FIXED: logo now uses asset()
                src={asset('kindpng_6758232.png')}
                alt="Favicon"
                className="w-4 h-4 md:w-6 md:h-6 inline-block mr-2 rounded-full"
                style={{
                  imageRendering: 'auto',
                  filter: 'contrast(1.3) brightness(1.2) saturate(1.1)',
                  WebkitFilter: 'contrast(1.3) brightness(1.2) saturate(1.1)',
                  objectFit: 'cover',
                }}
              />
              <span className="text-purple-400 animate-blink-cursor">
                {'>'}
              </span>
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

            <div className="pixel-card-enhanced border-green-400 p-6 mb-12 hover:pixel-glow-subtle transition-all duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-3 h-3 bg-green-400 blink"></div>
                <span className="pixel-font text-green-400 text-sm">
                  [ TACTICAL_DOSSIER_ACCESSED ]
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">PROJECT:</span>
                      <span className="text-white font-bold">
                        PIER39.AI_DASHBOARD.EXE
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">CLASSIFICATION:</span>
                      <span className="text-white">UX/UI + IA OVERHAUL</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">PROJECT_TYPE</span>
                      <span className="text-white">PERSONAL PROJECT</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">DURATION:</span>
                      <span className="text-white">5 WEEKS, 2024</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-cyan-400">MISSION_STATUS:</span>
                      <span className="text-green-400 font-bold">
                        DESIGN_COMPLETE
                      </span>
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
                PIER39.AI_DASHBOARD.EXE
              </h1>
              <p className="text-xl md:text-2xl text-high-contrast mb-4 font-mono font-bold">
                2025 · UX/UI + SYSTEM REDESIGN · AI ADVERTISING
              </p>

              <div className="mb-8">
                <div className="pixel-card-enhanced border-purple-400 p-4 bg-slate-800/50 inline-block">
                  <div className="pixel-font text-lg text-purple-400 animate-simple-fade-up">
                    {heroTaglines[currentHeroSlide]}
                  </div>
                </div>
              </div>

              <div className="max-w-3xl mx-auto mb-12">
                <p className="font-mono text-high-contrast text-lg leading-relaxed bg-slate-800/30 border border-gray-600 p-6">
                  Reimagining the ad space: empowering advertisers to discover
                  meaningful insights through AI, streamline workflows, and
                  drive ROAS through clarity.
                </p>
              </div>
            </div>

            <div className="pixel-card-enhanced border-cyan-400 overflow-hidden hover:pixel-glow-subtle transition-all duration-300">
              <div className="relative">
                <div className="p-4 bg-cyan-400/10 border-b border-cyan-400">
                  <div className="pixel-font text-cyan-400 text-sm font-bold">
                    AI_POWERED_DASHBOARD_UI.MOCK
                  </div>
                </div>
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative p-4 w-full">
                  <img
                    src={asset('PIER39_AI_DASHBOARD.png')}
                    alt="Pier 39 AI Dashboard Mockup"
                    className="w-full max-h-[835px] object-contain border border-cyan-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SYSTEM_FOUNDATION.EXE */}
        <section className="py-16 px-6 relative" data-section="audit">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('audit') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-green-400 bg-slate-900/80 border border-green-400 px-2 py-1 animate-fade-in">
                [ MODULE_03.DEPLOYED ✅ ]
              </div>
            )}

            <h2 className="pixel-font text-2xl text-green-400 mb-12 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span>{' '}
              [ SYSTEM_FOUNDATION.EXE ]
            </h2>

            <div className="space-y-6 mt-12">
              {blueprintImages.map((img, idx) => (
                <div
                  key={idx}
                  className="pixel-card-enhanced border-green-400 overflow-hidden transition-all duration-300"
                >
                  <div className="p-4 bg-green-400/10 border-b border-green-400">
                    <div className="pixel-font text-green-400 text-sm font-bold">
                      {img.label}
                    </div>
                    <div className="font-mono text-xs text-gray-400 mt-1">
                      {img.caption}
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative p-4 w-full">
                    <img
                      src={img.src}
                      alt={img.label}
                      className="w-full max-h-[835px] object-contain border border-green-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WIREFRAME_WALKTHROUGH */}
        <section className="mt-12" data-section="wireframes">
          <h2 className="pixel-font text-2xl text-green-400 mb-12 text-center font-bold">
            <span className="text-green-400 animate-blink-cursor">{'>'}</span> [
            WIREFRAME_WALKTRHOUGH.EXE ]
          </h2>

          <div className="space-y-12 mx-auto max-w-6xl">
            {wireframeScreens.map((screen, index) => (
              <div
                key={index}
                className="mx-auto pixel-card-enhanced border-green-400 hover:pixel-glow-subtle transition-all duration-300"
              >
                <div className="bg-slate-800/90">
                  <div className="p-4 bg-green-400/10 border-b border-green-400">
                    <div className="pixel-font text-green-400 text-sm font-bold">
                      {screen.name}
                    </div>
                    <div className="font-mono text-xs text-gray-400 mt-1">
                      <span className="text-white font-semibold">Purpose:</span>{' '}
                      {screen.purpose}
                    </div>
                    <div className="font-mono text-xs text-gray-400 mt-1">
                      <span className="text-white font-semibold">
                        Design Decisions:
                      </span>{' '}
                      <ul className="list-disc list-inside text-xs font-mono text-gray-400 mt-2">
                        {screen.decisions.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-slate-800 to-slate-700 flex items-center justify-center relative p-4 w-full">
                    <img
                      src={screen.image}
                      alt={screen.name}
                      className="w-full h-auto object-fill border border-green-400"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTION_LOGIC & SYSTEM_BEHAVIOR */}
        <section className="py-16 px-6 relative" data-section="logic">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('logic') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-purple-400 bg-slate-900/80 border border-purple-400 px-2 py-1 animate-fade-in">
                [ MODULE_05.DEPLOYED ✅ ]
              </div>
            )}

            <h2 className="pixel-font text-2xl text-purple-400 mb-8 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span>{' '}
              [ INTERACTION_LOGIC_AND_SYSTEM_BEHAVIOR.EXE ]
            </h2>

            <div className="max-w-4xl mx-auto mb-10">
              <p className="font-mono text-high-contrast text-sm leading-relaxed bg-slate-800/30 border border-gray-600 p-6">
                The wireframes communicate what users see. This section captures
                how the system behaves underneath—when AI intervenes, how
                defaults guide decision-making, and what guardrails prevent
                misconfiguration without blocking user intent.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {interactionLogic.map((item, idx) => (
                <div
                  key={idx}
                  className="pixel-card-enhanced border-purple-400 p-6 hover:pixel-glow-subtle transition-all duration-300 hover-scale"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-900/60 border border-gray-600 p-2">
                        {item.icon}
                      </div>
                      <div>
                        <div className="pixel-font text-purple-400 text-sm font-bold">
                          {item.title}
                        </div>
                        <div className="font-mono text-xs text-gray-400 mt-1">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="pixel-font text-[10px] text-gray-400 bg-slate-800 border border-gray-600 px-2 py-1">
                      LOGIC_NODE {idx + 1}
                    </div>
                  </div>

                  <ul className="list-disc list-inside font-mono text-xs text-gray-300 space-y-2">
                    {item.points.map((p, i) => (
                      <li key={i} className="text-high-contrast">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDGE_CASES_AND_FAILURE_STATES */}
        <section className="py-16 px-6 relative" data-section="edge-cases">
          <div className="container mx-auto max-w-6xl">
            {visibleSections.has('edge-cases') && (
              <div className="absolute top-4 right-4 pixel-font text-xs text-yellow-400 bg-slate-900/80 border border-yellow-400 px-2 py-1 animate-fade-in">
                [ MODULE_06.DEPLOYED ⚠️ ]
              </div>
            )}

            <h2 className="pixel-font text-2xl text-yellow-400 mb-8 text-center font-bold">
              <span className="text-green-400 animate-blink-cursor">{'>'}</span>{' '}
              [ EDGE_CASES_AND_FAILURE_STATES.EXE ]
            </h2>

            <div className="max-w-4xl mx-auto mb-10">
              <p className="font-mono text-high-contrast text-sm leading-relaxed bg-slate-800/30 border border-gray-600 p-6">
                Beyond ideal flows, the system was designed to handle
                uncertainty, incomplete inputs, and suboptimal configurations
                gracefully—without blocking progress or eroding trust.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {edgeCases.map((item, idx) => (
                <div
                  key={idx}
                  className="pixel-card-enhanced border-yellow-400 p-6 hover:pixel-glow-subtle transition-all duration-300 hover-scale"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-900/60 border border-gray-600 p-2">
                        {item.icon}
                      </div>
                      <div>
                        <div className="pixel-font text-yellow-400 text-sm font-bold">
                          {item.title}
                        </div>
                        <div className="font-mono text-xs text-gray-400 mt-1">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="pixel-font text-[10px] text-gray-400 bg-slate-800 border border-gray-600 px-2 py-1">
                      EDGE_CASE {idx + 1}
                    </div>
                  </div>

                  <ul className="list-disc list-inside font-mono text-xs text-gray-300 space-y-2">
                    {item.behavior.map((rule, i) => (
                      <li key={i} className="text-high-contrast">
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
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
                  <span className="pixel-font text-xs text-green-400 font-bold">
                    MISSION_STATUS: DESIGN_COMPLETE
                  </span>
                </div>
                <div className="pixel-font text-xs text-gray-400">
                  pier39.ai.casefile v2025.1
                </div>
              </div>
              <div className="mt-4 font-mono text-high-contrast text-sm text-center">
                © 2025 SEBIN MANGALAN • PIER39.AI ADVERTISER DASHBOARD (CONCEPT)
                <span className="animate-blink-cursor ml-2">_</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Pier39CaseStudy;
