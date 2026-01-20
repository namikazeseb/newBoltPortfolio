import React from 'react';
import { MapPin, Calendar, Award, Briefcase } from 'lucide-react';

const Journey: React.FC = () => {
  const experiences = [
    {
      year: '2024',
      title: 'SENIOR PRODUCT DESIGNER',
      company: 'PIXELCORP STUDIOS',
      location: 'SAN FRANCISCO, CA',
      type: 'FULL_TIME',
      description:
        'Leading design for next-gen gaming platforms and immersive experiences.',
      achievements: [
        'INCREASED USER ENGAGEMENT BY 45% THROUGH GAMIFICATION',
        'LED DESIGN SYSTEM OVERHAUL FOR 3 PRODUCT LINES',
        'MENTORED 4 JUNIOR DESIGNERS',
      ],
      technologies: ['FIGMA', 'PRINCIPLE', 'UNITY', 'BLENDER'],
      icon: '🎮',
    },
    {
      year: '2022',
      title: 'PRODUCT DESIGNER',
      company: 'TECHFLOW INC',
      location: 'REMOTE',
      type: 'FULL_TIME',
      description:
        'Focused on mobile app design and user research for fintech solutions.',
      achievements: [
        'REDUCED USER DROP-OFF RATE BY 30%',
        'IMPLEMENTED ACCESSIBILITY STANDARDS ACROSS ALL PRODUCTS',
        'COLLABORATED WITH 15+ CROSS-FUNCTIONAL TEAMS',
      ],
      technologies: ['SKETCH', 'INVISION', 'PRINCIPLE', 'ZEPLIN'],
      icon: '💰',
    },
    {
      year: '2020',
      title: 'UX DESIGNER',
      company: 'STARTUPLAB',
      location: 'NEW YORK, NY',
      type: 'FULL_TIME',
      description:
        'Designed user experiences for early-stage startup products.',
      achievements: [
        'LAUNCHED 3 SUCCESSFUL PRODUCT MVPS',
        'CONDUCTED 50+ USER INTERVIEWS',
        'IMPROVED CONVERSION RATES BY 25%',
      ],
      technologies: ['FIGMA', 'MIRO', 'HOTJAR', 'MAZE'],
      icon: '🚀',
    },
    {
      year: '2018',
      title: 'VISUAL DESIGNER',
      company: 'CREATIVE AGENCY',
      location: 'LOS ANGELES, CA',
      type: 'CONTRACT',
      description:
        'Created visual designs for various client projects and branding.',
      achievements: [
        'DESIGNED 20+ BRAND IDENTITIES',
        'WON 3 DESIGN AWARDS',
        'MANAGED CLIENT RELATIONSHIPS',
      ],
      technologies: ['PHOTOSHOP', 'ILLUSTRATOR', 'AFTER EFFECTS'],
      icon: '🎨',
    },
  ];

  return (
    <section id="journey" className="py-20 px-6 relative z-10">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-cyan-400 flex-1"></div>
            <div className="px-6 pixel-font text-xs text-green-400 bg-slate-800 border border-green-400 py-1">
              [ LOADING TIMELINE... ]
            </div>
            <div className="h-px bg-cyan-400 flex-1"></div>
          </div>

          <h2 className="pixel-font text-3xl md:text-4xl mb-4">
            <span className="text-green-400 animate-blink-cursor">{'>'}</span>
            <span className="text-cyan-400 ml-2">JOURNEY</span>
            <span className="text-purple-400">.LOG</span>
          </h2>
          <div className="font-mono text-gray-400 text-lg bg-slate-800/30 border border-gray-600 px-4 py-2 inline-block">
            [ LOADING_EXPERIENCE_DATA... ]
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-1 bg-green-400 border-l-2 border-green-400 z-0"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative pl-10 md:pl-20"
                style={{ '--stagger-delay': index } as React.CSSProperties}
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-2 md:left-6 top-8 w-5 h-5 bg-green-400 border-[3px] border-slate-900 animate-float z-10"
                  style={{ animationDelay: `${index * 0.3}s` }}
                ></div>

                {/* Experience Card */}
                <div className="pixel-card-enhanced p-8 border-purple-400 hover:pixel-glow-subtle transition-all duration-300 hover-scale">
                  <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
                    <div className="flex items-start space-x-4">
                      <div
                        className="text-3xl md:text-4xl animate-float bg-slate-800 border-2 border-gray-600 p-2"
                        style={{ animationDelay: `${index * 0.5}s` }}
                      >
                        {exp.icon}
                      </div>
                      <div>
                        <h3
                          className="pixel-font text-xl text-cyan-400 mb-1 cursor-pointer hover:text-green-400 transition-colors"
                          onClick={() => (window.location.href = '#work')}
                        >
                          {exp.title}
                        </h3>
                        <p className="pixel-font text-lg text-purple-400">
                          {exp.company}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-medium-contrast font-mono text-sm mt-2">
                          <div className="flex items-center space-x-1 bg-slate-800 border border-gray-600 px-2 py-1">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.year}</span>
                          </div>
                          <div className="flex items-center space-x-1 bg-slate-800 border border-gray-600 px-2 py-1">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center space-x-1 bg-slate-800 border border-gray-600 px-2 py-1">
                            <Briefcase className="w-4 h-4" />
                            <span>{exp.type}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pixel-font text-2xl tag-yellow bg-slate-800 border-2 border-yellow-400 px-3 py-1 self-start md:self-center">
                      {exp.year}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-mono text-high-contrast mb-6 leading-relaxed bg-slate-800/30 border border-gray-600 p-4">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="pixel-font text-sm text-yellow-400 mb-3 flex items-center bg-slate-800 border border-yellow-400 px-2 py-1 inline-block">
                      <Award className="w-5 h-5 mr-2" />[ ACHIEVEMENTS ]
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="flex items-start space-x-2 bg-slate-800/50 border border-gray-600 p-2"
                        >
                          <span className="text-cyan-400 font-mono text-sm mt-1">
                            ▸
                          </span>
                          <span className="font-mono text-high-contrast text-sm">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="pixel-font text-sm text-purple-400 mb-3 bg-slate-800 border border-purple-400 px-2 py-1 inline-block">
                      [ TECH_STACK ]
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="tag-purple px-3 py-1 pixel-font text-xs border-2 border-slate-900 hover:scale-105 transition-transform pixel-cursor focus-ring"
                          tabIndex={0}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
