
"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export function CyberBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate random particle data only once on mount to prevent hydration mismatch
  const particles = useMemo(() => {
    return [...Array(40)].map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: Math.random() * 0.5 + 0.5,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.1,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-black overflow-hidden pointer-events-none">
      {/* Infinite Atmospheric Depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#00150a_0%,#000_100%)] opacity-60" />

      {/* Cinematic Orbital Ring in the Distance */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] border-[1px] border-emerald-500/5 rounded-full blur-[2px]"
      />
      
      {/* Liquid Volumetric Aurora - Emerald Core */}
      <motion.div 
        animate={{ 
          scale: [1, 1.15, 1],
          x: [0, 40, 0],
          y: [0, -40, 0],
          opacity: [0.08, 0.15, 0.08],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-20%] w-[100vw] h-[90vh] bg-primary/20 blur-[200px] rounded-full mix-blend-screen"
      />
      
      {/* Cinematic Fog Layers */}
      <motion.div 
        animate={{ 
          x: [-100, 100],
          opacity: [0.02, 0.05, 0.02]
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"
      />

      {/* Floating Volumetric Particles */}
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
              opacity: [0, p.opacity, 0]
            }}
            transition={{ 
              duration: p.duration, 
              repeat: Infinity, 
              ease: "linear",
              delay: p.delay
            }}
            className="absolute w-[2px] h-[2px] bg-white rounded-full blur-[1px]"
          />
        ))}
      </div>

      {/* Realistic Shadow Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.9)_100%)]" />
    </div>
  );
}
