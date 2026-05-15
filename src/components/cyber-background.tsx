"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export function CyberBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => {
    return [...Array(50)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: Math.random() * 0.4 + 0.3,
      duration: Math.random() * 15 + 15,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.5 + 0.2,
      color: Math.random() > 0.7 ? '#ff0000' : Math.random() > 0.8 ? '#9d00ff' : '#00ff9d',
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-black overflow-hidden pointer-events-none">
      {/* Deep Atmospheric Base */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#000a05_0%,#000_100%)] opacity-80" />

      {/* Spectral Aurora Layers */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [-20, 20, -20],
          y: [-20, 20, -20],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-20%] w-[120vw] h-[100vh] bg-primary/20 blur-[180px] rounded-full mix-blend-screen"
      />

      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          x: [20, -20, 20],
          y: [20, -20, 20],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-20%] right-[-20%] w-[100vw] h-[80vh] bg-accent/20 blur-[200px] rounded-full mix-blend-screen"
      />

      {/* Grid Floor Effect */}
      <div className="absolute inset-0 opacity-[0.05]" 
        style={{ 
          backgroundImage: `linear-gradient(#00ff9d 1px, transparent 1px), linear-gradient(90deg, #00ff9d 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
          maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)'
        }} 
      />

      {/* Volumetric Particles */}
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
              y: [null, "-10%"],
              opacity: [0, p.opacity, 0]
            }}
            transition={{ 
              duration: p.duration, 
              repeat: Infinity, 
              ease: "linear",
              delay: p.delay
            }}
            className="absolute w-[2px] h-[2px] rounded-full blur-[1px]"
            style={{ backgroundColor: p.color }}
          />
        ))}
      </div>

      {/* Heavy Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,rgba(0,0,0,0.95)_100%)]" />
    </div>
  );
}