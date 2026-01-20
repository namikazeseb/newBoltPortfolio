import { useState, useEffect } from 'react';

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleNav = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* MENU Button */}
      {!isOpen && (
        <div className="fixed top-2 right-4 z-[110] md:hidden">
          <button
            onClick={() => setIsOpen(true)}
            className="pixel-font text-xs text-cyan-300 border border-cyan-400 px-4 py-2 bg-black hover:bg-cyan-400 hover:text-black transition-all"
            aria-label="Open mobile menu"
          >
            ☰ MENU
          </button>
        </div>
      )}

      {/* Fullscreen Menu Overlay */}
      <div
        className={`fixed inset-0 z-[999] bg-[#0f172a] h-screen text-white transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Top Bar */}
        <div className="flex justify-between items-center p-4 border-b border-cyan-400 bg-[#0f172a]">
          <h2 className="text-cyan-300 pixel-font text-sm">
            design.exe / menu
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-cyan-300 border border-cyan-400 px-3 py-1 hover:bg-cyan-400 hover:text-black transition"
            aria-label="Close mobile menu"
          >
            ✕
          </button>
        </div>

        {/* Links */}
        <ul className="flex flex-col gap-5 px-6 py-6 text-sm font-mono">
          {[
            { id: 'hero', label: '🏠 Home' },
            { id: 'about', label: '🧠 About Me' },
            { id: 'work', label: '💼 Work' },
            { id: 'journey', label: '🧭 Journey' },
            { id: 'experiments', label: '🧪 Experiments' },
            { id: 'contact', label: '📩 Contact' },
          ].map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => handleNav(id)}
                className="text-cyan-300 hover:text-cyan-100 w-full text-left transition-all pixel-font"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
