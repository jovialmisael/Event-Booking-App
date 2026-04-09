import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const generateParticles = (count) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 100, // percentage string
    y: -20, // start above screen
    size: Math.random() * 8 + 4, // 4px to 12px
    color: Math.random() > 0.5 ? '#d4af37' : '#8a2be2', // gold or neon violet
    delay: Math.random() * 1.5,
    duration: Math.random() * 2 + 2, // 2s to 4s
    rotation: Math.random() * 360,
  }));
};

export default function ParticleSystem({ active }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (active) {
      setParticles(generateParticles(50));
      const timer = setTimeout(() => {
        setParticles([]);
      }, 4500); // clear after animation completes
      return () => clearTimeout(timer);
    } else {
      setParticles([]);
    }
  }, [active]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ 
              x: `${p.x}vw`, 
              y: `${p.y}vh`, 
              opacity: 0, 
              rotate: 0, 
              scale: 0 
            }}
            animate={{ 
              y: '120vh', 
              opacity: [0, 1, 1, 0], 
              rotate: p.rotation + 360, 
              scale: [0, 1, 1, 0.5] 
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: "circIn"
            }}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
