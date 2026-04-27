import React, { useEffect } from 'react';

const OrineText = ({ 
  className = '', 
  size = 'text-6xl',
  gradient = 'from-blue-500 via-purple-500 to-purple-700'
}) => {
  useEffect(() => {
    // Load Orbitron font dynamically
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap';
    link.rel = 'stylesheet';
    
    // Check if font is already loaded
    if (!document.querySelector(`link[href="${link.href}"]`)) {
      document.head.appendChild(link);
    }
    
    return () => {
      // Cleanup is optional for fonts, but good practice
      const existingLink = document.querySelector(`link[href="${link.href}"]`);
      if (existingLink) {
        document.head.removeChild(existingLink);
      }
    };
  }, []);

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <h1 
        className={`
          ${size}
          font-bold
          text-center
          select-none
          bg-gradient-to-r
          ${gradient}
          bg-clip-text
          text-transparent
          tracking-wider
          transition-all
          duration-300
          hover:scale-105
        `}
        style={{
          fontFamily: 'Orbitron, monospace',
          fontWeight: 900,
          filter: 'drop-shadow(0 0 4px rgba(139, 92, 246, 0.5))'
        }}
      >
        ORINE
      </h1>
    </div>
  );
};

export default OrineText;
