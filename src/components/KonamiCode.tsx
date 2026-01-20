import React, { useEffect, useState } from 'react';

interface KonamiCodeProps {
  onUnlock: () => void;
}

const KonamiCode: React.FC<KonamiCodeProps> = ({ onUnlock }) => {
  const [sequence, setSequence] = useState<string[]>([]);
  const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
  ];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const newSequence = [...sequence, event.code];
      
      // Keep only the last 10 keys
      if (newSequence.length > 10) {
        newSequence.shift();
      }
      
      setSequence(newSequence);
      
      // Check if the sequence matches the Konami code
      if (newSequence.length === 10) {
        const matches = newSequence.every((key, index) => key === konamiSequence[index]);
        if (matches) {
          onUnlock();
          setSequence([]);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sequence, onUnlock]);

  return null;
};

export default KonamiCode;