import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ChevronRight, Monitor, Smartphone, Tablet } from 'lucide-react';

const Work: React.FC = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      id: 1,
      title: 'NAUTICACORE FLEET PORTAL',
      category: 'WEB_PLATFORM',
      description: 'A complete UX/UI redesign of NauticaCore\'s legacy fleet management system into a streamlined certification dashboard.',
      technologies: ['FIGMA', 'PRINCIPLE', 'PROTOPIE'],
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600',
      year: '2024',
      role: 'UX/UI DESIGNER',
      challenge: 'How to transform a cluttered legacy system into an intuitive operator interface?',
      solution: 'Restructured IA around task-focused workflows with clear certification timelines.',
      outcome: '60% FASTER ONBOARDING, 2X CERTIFICATION COMPLETIONS',
      devices: ['desktop', 'tablet', 'mobile']
    },
    {
      id: 2,
      title: 'FINWISE REBUILD',
      category: 'FINTECH_PLATFORM',
      description: 'Complete redesign of a legacy investment platform to modernize UX, visual hierarchy, and navigation for mid-level investors.',
      technologies: ['FIGMA', 'PRINCIPLE', 'MIRO'],
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600',
      year: '2023',
      role: 'UX/UI DESIGNER',
      challenge: 'How to make complex financial data accessible to non-finance users?',
      solution: 'Created modular dashboard system with clear visual hierarchy and role-based navigation.',
      outcome: '25% REDUCTION IN DROP-OFF, 38% INCREASE IN PORTFOLIO COMPLETION',
      devices: ['desktop', 'tablet', 'mobile']
    },
    {
      id: 3,
      title: 'GAMEHUB DASHBOARD',
      category: 'WEB_PLATFORM',
      description: 'Gaming analytics dashboard with retro-futuristic design inspired by cyberpunk aesthetics.',
      technologies: ['FIGMA', 'FRAMER', 'BLENDER'],
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
      year: '2023',
      role: 'SENIOR UX DESIGNER',
      challenge: 'Present complex gaming data in an intuitive, visually appealing way.',
      solution: 'Implemented a modular card system with terminal-inspired typography.',
      outcome: '40% IMPROVEMENT IN USER TASK COMPLETION TIME',
      devices: ['desktop', 'tablet']
    },
    {
      id: 4,
      title: 'PIXELCRAFT STUDIO',
      category: 'CREATIVE_TOOL',
      description: 'Web-based pixel art editor with collaborative features and animation timeline.',
      technologies: ['FIGMA', 'REACT', 'WEBGL'],
      image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=600',
      year: '2023',
      role: 'PRODUCT DESIGNER',
      challenge: 'Make pixel art creation accessible to beginners while powerful for pros.',
      solution: 'Designed a layered interface with contextual tool panels.',
      outcome: '10K+ ACTIVE USERS, FEATURED IN DESIGN GALLERIES',
      devices: ['desktop']
    },
    {
      id: 5,
      title: 'PIER 39.AI DASHBOARD',
      category: 'AI_PLATFORM',
      description: 'AI-powered advertiser dashboard with smart campaign setup, real-time insights, and intelligent decision support.',
      technologies: ['FIGMA', 'PRINCIPLE', 'AI UX'],
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
      year: '2024',
      role: 'UX/UI DESIGNER',
      challenge: 'How to make AI recommendations feel natural and trustworthy in high-stakes advertising?',
      solution: 'Created contextual AI assistance that guides without overwhelming, with clear explanations.',
      outcome: 'INTUITIVE AI INTEGRATION, STREAMLINED WORKFLOWS, CONFIDENT DECISION-MAKING',
      devices: ['desktop', 'tablet']
    }
  ];

  // Update the projects array to include the new project
  const allProjects = [
    ...projects,
    {
      id: 7,
      title: 'PRODUCT SPACE REDESIGN',
      category: 'HOMEPAGE_REDESIGN',
      description: 'A user-first redesign of The Product Space homepage focused on hierarchy, clarity, and modern design language.',
      technologies: ['FIGMA', 'SKETCH', 'PRINCIPLE'],
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
      year: '2024',
      role: 'PRODUCT DESIGNER',
      challenge: 'How to improve conversion through better visual hierarchy and user flow?',
      solution: 'Restructured content with clear value proposition and strategic CTA placement.',
      outcome: 'IMPROVED CLARITY, MODERN DESIGN LANGUAGE, BETTER UX',
      devices: ['desktop', 'tablet', 'mobile']
    }
  ];

  const getDeviceIcon = (device: string) => {
    switch (device) {
      case 'mobile': return <Smartphone className="w-4 h-4" />;
      case 'tablet': return <Tablet className="w-4 h-4" />;
      case 'desktop': return <Monitor className="w-4 h-4" />;
      default: return <Monitor className="w-4 h-4" />;
    }
  };

  return (
    <section id="work" className="py-20 px-6 relative z-10">
      <div className="container mx-auto">
        {/* Enhanced Section Header */}
        <div className="text-center mb-16">
          {/* Terminal-style Section Divider */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-purple-400 flex-1"></div>
            <div className="px-6 pixel-font text-xs text-cyan-400 bg-slate-800 border border-cyan-400 py-1">
              ━━━━━ ★ ━━━━━
            </div>
            <div className="h-px bg-purple-400 flex-1"></div>
          </div>
          
          <h2 className="pixel-font text-3xl md:text-4xl mb-4">
            <span className="text-green-400 animate-blink-cursor">{'>'}</span>
            <span className="text-cyan-400 ml-2">SELECTED</span>
            <span className="text-purple-400">.WORK</span>
          </h2>
          <div className="font-mono text-gray-400 text-lg bg-slate-800/30 border border-gray-600 px-4 py-2 inline-block">
            [ LOADING_PROJECT_FILES... ]
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Enhanced Project List */}
          <div className="lg:col-span-1">
            <div className="pixel-card-enhanced p-4 sm:p-6 border-purple-400 lg:sticky lg:top-24" style={{ '--stagger-delay': '1' } as React.CSSProperties}>
              <h3 className="pixel-font text-lg text-purple-400 mb-4 bg-slate-800 border border-purple-400 p-2">[ PROJECT_INDEX ]</h3>
              <div className="space-y-2">
                {allProjects.map((project, index) => (
                  <button
                    key={project.id}
                    onClick={() => setActiveProject(index)}
                    className={`w-full text-left p-3 sm:p-4 border-2 transition-all duration-200 pixel-cursor hover:scale-105 ${
                      activeProject === index
                        ? 'bg-purple-400 border-purple-400 text-black pixel-glow-subtle'
                        : 'bg-slate-800 border-gray-600 text-gray-300 hover:border-purple-400 hover:pixel-glow-subtle'
                    } focus-ring`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="pixel-font text-xs mb-1 leading-relaxed">{project.title}</div>
                        <div className={`font-mono text-xs ${activeProject === index ? 'text-gray-800' : 'text-gray-400'}`}>{project.category}</div>
                      </div>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Project Detail */}
          <div className="lg:col-span-2">
            <div className="pixel-card-enhanced border-cyan-400 overflow-hidden hover:border-green-400 transition-all duration-300 hover:pixel-glow-subtle hover-scale" style={{ '--stagger-delay': '2' } as React.CSSProperties}>
              {/* Enhanced Project Image */}
              <div className="relative h-48 sm:h-56 md:h-64 lg:h-80 overflow-hidden group">
                <img
                  src={allProjects[activeProject].image}
                  alt={allProjects[activeProject].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                
                {/* Enhanced pixel frame overlay */}
                <div className="absolute inset-2 sm:inset-4 border-2 border-cyan-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4">
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {allProjects[activeProject].devices.map((device, index) => (
                        <div key={index} className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-cyan-400 flex items-center justify-center bg-slate-900/80 animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                          {getDeviceIcon(device)}
                        </div>
                      ))}
                    </div>
                    <div className="pixel-font text-xs tag-yellow bg-slate-900/80 border border-yellow-400 px-1 sm:px-2 py-1">
                      {allProjects[activeProject].year}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 md:p-8">
                {/* Enhanced Project Header */}
                <div className="mb-8">
                  <h3 className="pixel-font text-lg sm:text-xl md:text-2xl text-cyan-400 mb-2 leading-relaxed">
                    {allProjects[activeProject].title}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-gray-400 mb-4 bg-slate-800 border border-gray-600 px-2 py-1 inline-block">
                    {allProjects[activeProject].role} • {allProjects[activeProject].category}
                  </p>
                  <p className="font-mono text-sm sm:text-base text-gray-300 leading-relaxed bg-slate-800/30 border border-gray-600 p-3 sm:p-4">
                    {allProjects[activeProject].description}
                  </p>
                </div>

                {/* Enhanced Technologies */}
                <div className="mb-8">
                  <h4 className="pixel-font text-xs sm:text-sm text-purple-400 mb-3 bg-slate-800 border border-purple-400 px-2 py-1 inline-block">[ TECH_STACK ]</h4>
                  <div className="flex flex-wrap gap-2">
                    {allProjects[activeProject].technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="tag-purple px-2 sm:px-3 py-1 pixel-font text-xs border-2 border-slate-900 hover:scale-105 transition-transform pixel-cursor focus-ring" tabIndex={0}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Enhanced Process */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
                  <div className="bg-slate-800/50 border border-gray-600 p-4">
                    <h4 className="pixel-font text-xs sm:text-sm text-yellow-400 mb-2 border-b border-yellow-400 pb-1">[ CHALLENGE ]</h4>
                    <p className="font-mono text-gray-300 text-xs sm:text-sm leading-relaxed">
                      {allProjects[activeProject].challenge}
                    </p>
                  </div>
                  <div className="bg-slate-800/50 border border-gray-600 p-4">
                    <h4 className="pixel-font text-xs sm:text-sm text-cyan-400 mb-2 border-b border-cyan-400 pb-1">[ SOLUTION ]</h4>
                    <p className="font-mono text-gray-300 text-xs sm:text-sm leading-relaxed">
                      {allProjects[activeProject].solution}
                    </p>
                  </div>
                  <div className="bg-slate-800/50 border border-gray-600 p-4 sm:col-span-2 md:col-span-1">
                    <h4 className="pixel-font text-xs sm:text-sm text-green-400 mb-2 border-b border-green-400 pb-1">[ OUTCOME ]</h4>
                    <p className="font-mono text-gray-300 text-xs sm:text-sm leading-relaxed">
                      {allProjects[activeProject].outcome}
                    </p>
                  </div>
                </div>

                {/* Enhanced Action Buttons */}
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  {activeProject === 0 ? (
                    <Link 
                      to="/case-study/nauticacore-fleet-portal"
                      className="pixel-button-enhanced-cyan flex items-center justify-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300 inline-flex hover-scale"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">VIEW_CASE_STUDY</span>
                      <span className="sm:hidden">CASE_STUDY</span>
                    </Link>
                  ) : activeProject === 1 ? (
                    <Link 
                      to="/case-study/finwise-rebuild"
                      className="pixel-button-enhanced-cyan flex items-center justify-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300 inline-flex hover-scale"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">VIEW_CASE_STUDY</span>
                      <span className="sm:hidden">CASE_STUDY</span>
                    </Link>
                  ) : activeProject === 4 ? (
                    <Link 
                      to="/case-study/pier39-ai-dashboard"
                      className="pixel-button-enhanced-cyan flex items-center justify-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300 inline-flex hover-scale"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">VIEW_CASE_STUDY</span>
                      <span className="sm:hidden">CASE_STUDY</span>
                    </Link>
                  ) : activeProject === 5 ? (
                    <Link 
                      to="/case-study/pier39-ai-dashboard"
                      className="pixel-button-enhanced-cyan flex items-center justify-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300 inline-flex hover-scale"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">VIEW_CASE_STUDY</span>
                      <span className="sm:hidden">CASE_STUDY</span>
                    </Link>
                  ) : activeProject === 5 ? (
                    <Link 
                      to="/case-study/product-space-redesign"
                      className="pixel-button-enhanced-cyan flex items-center justify-center space-x-2 pixel-cursor focus-ring no-underline transition-all duration-300 inline-flex hover-scale"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">VIEW_CASE_STUDY</span>
                      <span className="sm:hidden">CASE_STUDY</span>
                    </Link>
                  ) : (
                    <button 
                      className="pixel-button-enhanced-cyan flex items-center justify-center space-x-2 pixel-cursor focus-ring transition-all duration-300 hover-scale"
                      onClick={() => alert('Case study coming soon!')}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="hidden sm:inline">VIEW_CASE_STUDY</span>
                      <span className="sm:hidden">CASE_STUDY</span>
                    </button>
                  )}
                  <button 
                    className="pixel-button-secondary flex items-center justify-center space-x-2 pixel-cursor focus-ring transition-all duration-300"
                    onClick={() => alert('Source code not available for this project')}
                  >
                    <Github className="w-4 h-4" />
                    <span className="hidden sm:inline">SOURCE_CODE</span>
                    <span className="sm:hidden">CODE</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;