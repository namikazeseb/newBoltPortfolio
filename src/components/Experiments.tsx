import React, { useState } from 'react';
import { Camera, Palette, Code, Zap, ExternalLink, Heart } from 'lucide-react';

const Experiments: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const experiments = [
    {
      id: 1,
      title: 'NEON CITY',
      category: 'photography',
      description: 'Street photography with cyberpunk post-processing',
      image: 'https://images.pexels.com/photos/2448749/pexels-photo-2448749.jpeg?auto=compress&cs=tinysrgb&w=600',
      tools: ['LIGHTROOM', 'PHOTOSHOP'],
      year: '2024',
      likes: 234
    },
    {
      id: 2,
      title: 'PIXEL CHARACTER PACK',
      category: 'art',
      description: 'Collection of 16-bit style game characters',
      image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=600',
      tools: ['ASEPRITE', 'FIGMA'],
      year: '2024',
      likes: 567
    },
    {
      id: 3,
      title: 'ANIME DASHBOARD',
      category: 'ui',
      description: 'Experimental anime-themed admin interface',
      image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=600',
      tools: ['FIGMA', 'FRAMER'],
      year: '2023',
      likes: 345
    },
    {
      id: 4,
      title: 'RETRO TERMINAL',
      category: 'code',
      description: 'Custom terminal theme with pixel fonts',
      image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=600',
      tools: ['VS CODE', 'CSS'],
      year: '2023',
      likes: 189
    },
    {
      id: 5,
      title: 'SAKURA BLOOM',
      category: 'photography',
      description: 'Cherry blossom season in Tokyo',
      image: 'https://images.pexels.com/photos/1212487/pexels-photo-1212487.jpeg?auto=compress&cs=tinysrgb&w=600',
      tools: ['CAMERA', 'LIGHTROOM'],
      year: '2023',
      likes: 432
    },
    {
      id: 6,
      title: 'GAME UI KIT',
      category: 'ui',
      description: 'JRPG-inspired user interface elements',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600',
      tools: ['FIGMA', 'AFTER EFFECTS'],
      year: '2022',
      likes: 678
    }
  ];

  const filters = [
    { key: 'all', label: 'ALL', icon: <Zap className="w-4 h-4" /> },
    { key: 'photography', label: 'PHOTO', icon: <Camera className="w-4 h-4" /> },
    { key: 'art', label: 'ART', icon: <Palette className="w-4 h-4" /> },
    { key: 'ui', label: 'UI', icon: <Code className="w-4 h-4" /> },
    { key: 'code', label: 'CODE', icon: <Code className="w-4 h-4" /> },
  ];

  const filteredExperiments = activeFilter === 'all' 
    ? experiments 
    : experiments.filter(exp => exp.category === activeFilter);

  return (
    <section id="experiments" className="py-20 px-6 relative z-10">
      <div className="container mx-auto">
        {/* Enhanced Section Header */}
        <div className="text-center mb-16">
          {/* Terminal-style Section Divider */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-yellow-400 flex-1"></div>
            <div className="px-6 pixel-font text-xs text-purple-400 bg-slate-800 border border-purple-400 py-1">
              ▲ EXPERIMENTAL DATA ▲
            </div>
            <div className="h-px bg-yellow-400 flex-1"></div>
          </div>
          
          <h2 className="pixel-font text-3xl md:text-4xl mb-4">
            <span className="text-green-400 animate-blink-cursor">{'>'}</span>
            <span className="text-cyan-400 ml-2">EXPERIMENT</span>
            <span className="text-purple-400">.LOG</span>
          </h2>
          <div className="font-mono text-gray-400 text-lg bg-slate-800/30 border border-gray-600 px-4 py-2 inline-block">
            [ LOADING_CREATIVE_DATA... ]
          </div>
        </div>

        {/* Enhanced Filter Buttons */}
        <div className="flex justify-center mb-12">
          <div className="pixel-card-enhanced p-2 border-purple-400 inline-flex space-x-2">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`flex items-center space-x-2 px-4 py-2 border-2 pixel-font text-xs transition-all duration-200 pixel-cursor hover:scale-105 ${
                  activeFilter === filter.key
                    ? 'bg-purple-400 border-purple-400 text-slate-900'
                    : 'bg-slate-800 border-gray-600 text-gray-400 hover:border-purple-400'
                }`}
              >
                {filter.icon}
                <span>{filter.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Experiments Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExperiments.map((experiment, index) => (
            <div
              key={experiment.id}
              className="pixel-card-enhanced border-cyan-400 overflow-hidden group hover:border-purple-400 hover:pixel-glow-subtle transition-all duration-300 hover-scale"
              style={{ 
                '--stagger-delay': index,
                animationDelay: `${index * 0.1}s`
              } as React.CSSProperties}
            >
              {/* Enhanced Image */}
              <div className="relative h-48 overflow-hidden group-hover:bg-purple-400/5">
                <img
                  src={experiment.image}
                  alt={experiment.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                
                {/* Enhanced pixel frame on hover */}
                <div className="absolute inset-2 border-2 border-purple-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Enhanced Hover Overlay */}
                <div className="absolute inset-0 bg-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="pixel-button-enhanced-cyan flex items-center space-x-2 pixel-cursor focus-ring">
                    <ExternalLink className="w-4 h-4" />
                    <span>VIEW</span>
                  </button>
                </div>

                {/* Enhanced Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="tag-purple px-2 py-1 pixel-font text-xs border-2 border-slate-900 uppercase">
                    {experiment.category}
                  </span>
                </div>

                {/* Enhanced Year Badge */}
                <div className="absolute top-3 right-3">
                  <span className="tag-yellow px-2 py-1 pixel-font text-xs border-2 border-slate-900">
                    {experiment.year}
                  </span>
                </div>
              </div>

              {/* Enhanced Content */}
              <div className="p-6">
                <h3 className="pixel-font text-lg text-cyan-400 mb-2">
                  {experiment.title}
                </h3>
                <p className="font-mono text-gray-300 text-sm mb-4 leading-relaxed bg-slate-800/30 border border-gray-600 p-2">
                  {experiment.description}
                </p>

                {/* Enhanced Tools */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {experiment.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="bg-gray-700 text-gray-300 px-2 py-1 font-mono text-xs border border-gray-600 hover:border-green-400 transition-colors pixel-cursor focus-ring" tabIndex={0}
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Enhanced Footer */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-gray-700">
                  <div className="flex items-center space-x-2 text-gray-400 bg-slate-800 border border-gray-600 px-2 py-1">
                    <Heart className="w-4 h-4" />
                    <span className="font-mono text-sm">{experiment.likes}</span>
                  </div>
                  <button className="text-cyan-400 hover:text-cyan-300 transition-colors pixel-cursor hover:scale-110 focus-ring p-2">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Load More Button */}
        <div className="text-center mt-12">
          <button className="btn-secondary pixel-cursor focus-ring transition-all duration-300 hover-scale">
            <span className="text-yellow-400 animate-blink-cursor">{'>'}</span> LOAD_MORE_EXPERIMENTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default Experiments;