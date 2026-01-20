import React, { useState } from 'react';
import { Mail, Github, Linkedin, Twitter, Send, MapPin, Coffee } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, label: 'GITHUB', url: '#', color: 'text-gray-400' },
    { icon: <Linkedin className="w-5 h-5" />, label: 'LINKEDIN', url: '#', color: 'text-cyan-400' },
    { icon: <Twitter className="w-5 h-5" />, label: 'TWITTER', url: '#', color: 'text-purple-400' },
    { icon: <Mail className="w-5 h-5" />, label: 'EMAIL', url: 'mailto:sebin.mangalan@email.com', color: 'text-green-400' },
  ];

  return (
    <section id="contact" className="py-20 px-6 relative z-10">
      <div className="container mx-auto">
        {/* Enhanced Section Header */}
        <div className="text-center mb-16">
          {/* Terminal-style Section Divider */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-green-400 flex-1"></div>
            <div className="px-6 pixel-font text-xs text-cyan-400 bg-slate-800 border border-cyan-400 py-1">
              [ ESTABLISHING CONNECTION... ]
            </div>
            <div className="h-px bg-green-400 flex-1"></div>
          </div>
          
          <h2 className="pixel-font text-3xl md:text-4xl mb-4">
            <span className="text-green-400 animate-blink-cursor">{'>'}</span>
            <span className="text-cyan-400 ml-2">CONTACT</span>
            <span className="text-purple-400">.EXE</span>
          </h2>
          <div className="font-mono text-gray-400 text-lg bg-slate-800/30 border border-gray-600 px-4 py-2 inline-block">
            [ INITIALIZING_COMMUNICATION_PROTOCOL... ]
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Enhanced Contact Form */}
          <div className="pixel-card-enhanced p-4 sm:p-6 md:p-8 border-purple-400 hover:pixel-glow-subtle transition-all duration-300">
          <div className="pixel-card-enhanced p-4 sm:p-6 md:p-8 border-purple-400 hover:pixel-glow-subtle transition-all duration-300" style={{ '--stagger-delay': '1' } as React.CSSProperties}>
            <h3 className="pixel-font text-xl text-cyan-400 mb-6 bg-slate-800 border border-cyan-400 p-2">
              [ MESSAGE_TERMINAL ]
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Enhanced Name Field */}
              <div>
                <label htmlFor="name" className="form-label pixel-font text-xs sm:text-sm text-gray-400 mb-2 bg-slate-800 border border-gray-600 px-2 py-1 inline-block">
                  <span className="animate-blink-cursor">{'>'}</span> NAME_INPUT:
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full pixel-input-enhanced focus:shadow-lg focus:shadow-green-400/20 focus-ring"
                  placeholder="ENTER YOUR NAME..."
                  aria-describedby="name-help"
                />
                <div id="name-help" className="sr-only">Enter your full name for contact purposes</div>
              </div>

              {/* Enhanced Email Field */}
              <div>
                <label htmlFor="email" className="form-label pixel-font text-xs sm:text-sm text-gray-400 mb-2 bg-slate-800 border border-gray-600 px-2 py-1 inline-block">
                  <span className="animate-blink-cursor">{'>'}</span> EMAIL_ADDRESS:
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pixel-input-enhanced focus:shadow-lg focus:shadow-green-400/20 focus-ring"
                  placeholder="YOUR.EMAIL@DOMAIN.COM"
                  aria-describedby="email-help"
                />
                <div id="email-help" className="sr-only">Enter a valid email address for response</div>
              </div>

              {/* Enhanced Message Field */}
              <div>
                <label htmlFor="message" className="form-label pixel-font text-xs sm:text-sm text-gray-400 mb-2 bg-slate-800 border border-gray-600 px-2 py-1 inline-block">
                  <span className="animate-blink-cursor">{'>'}</span> MESSAGE_BODY:
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full pixel-input-enhanced resize-none focus:shadow-lg focus:shadow-green-400/20 focus-ring"
                  placeholder="WRITE YOUR MESSAGE HERE..."
                  aria-describedby="message-help"
                />
                <div id="message-help" className="sr-only">Enter your message or inquiry details</div>
              </div>

              {/* Enhanced Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full send-button pixel-button-enhanced-cyan flex items-center justify-center space-x-2 pixel-cursor focus-ring transition-all duration-300 text-sm ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
                aria-describedby="submit-help"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin w-5 h-5 border-2 border-current border-t-transparent rounded-full"></div>
                    <span>SENDING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span><span className="animate-blink-cursor">{'>'}</span> <span className="hidden sm:inline">SEND_MESSAGE</span><span className="sm:hidden">SEND</span></span>
                  </>
                )}
              </button>
              <div id="submit-help" className="sr-only">Submit your message to contact Sebin</div>
            </form>
          </div>
          </div>

          {/* Enhanced Contact Info */}
          <div className="space-y-8">
            {/* Enhanced Personal Info */}
            <div className="pixel-card-enhanced p-4 sm:p-6 md:p-8 border-cyan-400 hover:pixel-glow-subtle transition-all duration-300 hover-brightness" style={{ '--stagger-delay': '2' } as React.CSSProperties}>
              <h3 className="pixel-font text-xl text-cyan-400 mb-6 bg-slate-800 border border-cyan-400 p-2">
                [ CONTACT_INFO ]
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3 bg-slate-800/50 border border-gray-600 p-2 sm:p-3">
                  <div className="w-6 h-6 border-2 border-purple-400 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-purple-400" />
                  </div>
                  <span className="font-mono text-sm sm:text-base text-gray-300">SAN FRANCISCO, CA</span>
                </div>
                <div className="flex items-center space-x-3 bg-slate-800/50 border border-gray-600 p-2 sm:p-3">
                  <div className="w-6 h-6 border-2 border-yellow-400 flex items-center justify-center">
                    <Coffee className="w-4 h-4 text-yellow-400" />
                  </div>
                  <span className="font-mono text-xs sm:text-sm md:text-base text-gray-300">AVAILABLE FOR FREELANCE WORK</span>
                </div>
                <div className="flex items-center space-x-3 bg-slate-800/50 border border-gray-600 p-2 sm:p-3">
                  <div className="w-6 h-6 border-2 border-cyan-400 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-cyan-400" />
                  </div>
                  <span className="font-mono text-xs sm:text-sm md:text-base text-gray-300 break-all">SEBIN.MANGALAN@EMAIL.COM</span>
                </div>
              </div>
            </div>

            {/* Enhanced Social Links */}
            <div className="pixel-card-enhanced p-4 sm:p-6 md:p-8 border-green-400 hover:pixel-glow-subtle transition-all duration-300 hover-brightness" style={{ '--stagger-delay': '3' } as React.CSSProperties}>
              <h3 className="pixel-font text-xl text-green-400 mb-6 bg-slate-800 border border-green-400 p-2">
                [ SOCIAL_LINKS ]
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    className={`${link.color} transition-all duration-300 flex items-center space-x-2 sm:space-x-3 p-2 sm:p-3 border-2 border-gray-600 hover:border-current bg-slate-800 hover:bg-slate-700 hover:shadow-lg hover:shadow-current/20 pixel-cursor hover:scale-105 hover:-translate-y-1 focus-ring`}
                    aria-label={`Visit ${link.label} profile`}
                  >
                    {link.icon}
                    <span className="pixel-font text-xs hidden sm:inline">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Enhanced Status */}
            <div className="pixel-card-enhanced p-4 sm:p-6 md:p-8 border-green-400 hover:pixel-glow-subtle transition-all duration-300 hover-brightness" style={{ '--stagger-delay': '4' } as React.CSSProperties}>
              <h3 className="pixel-font text-xl text-green-400 mb-4 bg-slate-800 border border-green-400 p-2">
                [ STATUS ]
              </h3>
              <div className="flex items-center space-x-3 bg-slate-800/50 border border-gray-600 p-2 sm:p-3">
                <div className="w-3 h-3 bg-green-400 blink"></div>
                <span className="font-mono text-sm sm:text-base text-gray-300">ONLINE & AVAILABLE</span>
              </div>
              <p className="font-mono text-gray-400 text-xs sm:text-sm mt-2 bg-slate-800/30 border border-gray-600 p-2">
                USUALLY RESPONDS WITHIN 24 HOURS
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Footer with Terminal Style */}
        <div className="mt-16 pt-8 border-t-2 border-gray-700 bg-slate-800/30 backdrop-blur-sm">
          <div className="pixel-card-enhanced p-6 border-green-400 bg-slate-900/80 hover-brightness">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-green-400 blink"></div>
                <span className="pixel-font text-xs text-green-400">SYSTEM_STATUS: ONLINE</span>
              </div>
              <div className="pixel-font text-xs text-gray-400">
                SEBIN.MANGALAN.OS v2024.1
              </div>
            </div>
            <div className="mt-4 font-mono text-gray-300 text-sm text-center">
              © 2024 SEBIN MANGALAN • CRAFTED WITH{' '}
              <span className="text-purple-400">{'<3'}</span> AND LOTS OF{' '}
              <span className="text-yellow-400">☕</span>
              <span className="animate-blink-cursor ml-2">_</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;