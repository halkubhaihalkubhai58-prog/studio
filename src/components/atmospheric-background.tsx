
"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export function AtmosphericBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => {
    return [...Array(20)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * 10,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-background overflow-hidden pointer-events-none">
      {/* Soft Ethereal Glows */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-10%] w-[100vw] h-[100vh] bg-primary/10 blur-[120px] rounded-full"
      />
      
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -40, 0],
          y: [0, 60, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-10%] w-[80vw] h-[80vh] bg-accent/15 blur-[150px] rounded-full"
      />

      {/* Subtle Floating Dust */}
      <div className="absolute inset-0">
        {mounted && particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ 
              x: p.x + "%", 
              y: p.y + "%",
              scale: p.scale,
              opacity: 0
            }}
            animate={{ 
              y: [null, "100%"],
              opacity: [0, 0.2, 0]
            }}
            transition={{ 
              duration: p.duration, 
              repeat: Infinity, 
              ease: "linear",
              delay: p.delay
            }}
            className="absolute w-1 h-1 bg-primary/20 rounded-full blur-[2px]"
          />
        ))}
      </div>

      {/* Texture Layer */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
    </div>
  );
}
