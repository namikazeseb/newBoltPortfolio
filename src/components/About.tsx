import React from 'react';
import { Monitor, Palette, Coffee, Star, Zap, Target } from 'lucide-react';

const About: React.FC = () => {
  const skills = [
    { name: 'UX DESIGN', level: 95, icon: <Target className="w-4 h-4" /> },
    { name: 'UI DESIGN', level: 90, icon: <Monitor className="w-4 h-4" /> },
    { name: 'PROTOTYPING', level: 85, icon: <Zap className="w-4 h-4" /> },
    { name: 'VISUAL DESIGN', level: 88, icon: <Palette className="w-4 h-4" /> },
  ];

  const badges = [
    { name: 'ANIME LOVER', color: 'bg-purple-400' },
    { name: 'GACHA ADDICT', color: 'bg-cyan-400' },
    { name: 'JRPG MASTER', color: 'bg-yellow-400' },
    { name: 'PIXEL ARTIST', color: 'bg-green-400' },
  ];

  const tools = [
    { name: 'FIGMA', proficiency: 'EXPERT' },
    { name: 'BLENDER', proficiency: 'ADVANCED' },
    { name: 'NOTION', proficiency: 'EXPERT' },
    { name: 'PHOTOSHOP', proficiency: 'ADVANCED' },
  ];

  return (
    <section id="about" className="py-20 px-6 relative z-10">
      <div className="container mx-auto">
        {/* Enhanced Section Header */}
        <div className="text-center mb-16">
          {/* Terminal-style Section Divider */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex-1 h-px bg-green-400"></div>
            <div className="px-6 pixel-font text-xs text-yellow-400 bg-slate-800 border border-yellow-400 py-1">
              [ SYSTEM CHECKPOINT ]
            </div>
            <div className="flex-1 h-px bg-green-400"></div>
          </div>
          
          <h2 className="pixel-font text-3xl md:text-4xl mb-4">
            <span className="text-green-400 animate-blink-cursor">{'>'}</span>
            <span className="text-cyan-400 ml-2">CHARACTER</span>
            <span className="text-purple-400">.PROFILE</span>
          </h2>
          <div className="font-mono text-gray-400 text-lg bg-slate-800/30 border border-gray-600 px-4 py-2 inline-block">
            [ LOADING_PERSONAL_DATA... ]
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Enhanced Character Profile */}
          <div className="pixel-card-enhanced p-4 sm:p-6 md:p-8 border-purple-400 hover:pixel-glow-subtle transition-all duration-300">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-purple-400 border-4 border-slate-900 flex items-center justify-center text-2xl sm:text-3xl mr-4 sm:mr-6 animate-float" style={{ '--stagger-delay': '1' } as React.CSSProperties}>
                🎨
              </div>
              <div>
                <h3 className="pixel-font text-lg sm:text-xl text-cyan-400 mb-2">SEBIN MANGALAN</h3>
                <p className="font-mono text-xs sm:text-sm text-gray-400 bg-slate-800 border border-gray-600 px-2 py-1 inline-block">PRODUCT DESIGNER</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3 bg-slate-800/50 border border-gray-600 p-2">
                <div className="w-4 h-4 border border-yellow-400 flex items-center justify-center">
                  <Coffee className="w-3 h-3 text-yellow-400" />
                </div>
                <span className="font-mono text-gray-300">COFFEE LEVEL: ∞</span>
              </div>
              <div className="flex items-center space-x-3 bg-slate-800/50 border border-gray-600 p-2">
                <div className="w-4 h-4 border border-purple-400 flex items-center justify-center">
                  <Star className="w-3 h-3 text-purple-400" />
                </div>
                <span className="font-mono text-gray-300">FAVORITE: STUDIO GHIBLI</span>
              </div>
              <div className="flex items-center space-x-3 bg-slate-800/50 border border-gray-600 p-2">
                <div className="w-4 h-4 border border-cyan-400 flex items-center justify-center">
                  <Monitor className="w-3 h-3 text-cyan-400" />
                </div>
                <span className="font-mono text-gray-300">PLAYING: PERSONA 5</span>
              </div>
            </div>

            <p className="font-mono text-gray-300 leading-relaxed mb-8 text-sm bg-slate-800/30 border border-gray-600 p-4">
              A passionate product designer who believes that great design is like a well-crafted JRPG - 
              every pixel matters, every interaction tells a story, and the user's journey should feel magical. 
              When I'm not designing, you'll find me exploring virtual worlds or sketching pixel art.
            </p>

            {/* Enhanced Badges */}
            <div className="flex flex-wrap gap-2">
              {badges.map((badge, index) => (
                <span
                  key={index}
                  className={`${badge.color} text-black px-3 py-1 pixel-font text-xs border-2 border-slate-900 hover:scale-105 transition-transform pixel-cursor focus-ring`}
                >
                  {badge.name}
                </span>
              ))}
            </div>
          </div>

          {/* Enhanced Skills & Tools */}
          <div className="space-y-8">
            {/* Enhanced Skills */}
            <div className="pixel-card-enhanced p-8 border-cyan-400 hover:pixel-glow-subtle transition-all duration-300 hover-brightness">
              <h3 className="pixel-font text-xl text-cyan-400 mb-6 flex items-center">
                <div className="w-6 h-6 border border-cyan-400 flex items-center justify-center mr-3 bg-slate-800">
                  <Zap className="w-4 h-4" />
                </div>
                [ SKILL_STATS ]
              </h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <div className="w-4 h-4 border border-purple-400 flex items-center justify-center bg-slate-800">
                          <span className="text-purple-400">{skill.icon}</span>
                        </div>
                        <span className="pixel-font text-xs text-gray-300">{skill.name}</span>
                      </div>
                      <span className="pixel-font text-xs text-green-400 bg-slate-800 border border-green-400 px-2 py-1">{skill.level}%</span>
                    </div>
                    <div className="pixel-progress-enhanced">
                      <div
                        className="pixel-progress-fill-enhanced"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Tools */}
            <div className="pixel-card-enhanced p-8 border-green-400 hover:pixel-glow-subtle transition-all duration-300 hover-brightness">
              <h3 className="pixel-font text-xl text-green-400 mb-6 flex items-center">
                <div className="w-6 h-6 border border-green-400 flex items-center justify-center mr-3 bg-slate-800">
                  <Monitor className="w-4 h-4" />
                </div>
                [ EQUIPPED_TOOLS ]
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {tools.map((tool, index) => (
                  <div key={index} className="bg-slate-800 border-2 border-gray-600 p-4 hover:border-green-400 transition-all hover:pixel-glow-subtle pixel-cursor hover:scale-105 focus-ring" tabIndex={0}>
                    <div className="pixel-font text-xs text-white mb-1">{tool.name}</div>
                    <div className="font-mono text-xs text-gray-400">{tool.proficiency}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;