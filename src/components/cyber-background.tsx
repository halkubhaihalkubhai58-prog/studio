"use client";

import React from 'react';
import { motion } from 'framer-motion';

export function CyberBackground() {
  return (
    <div className="fixed inset-0 z-0 bg-background overflow-hidden pointer-events-none">
      {/* Liquid Aurora - Emerald */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-10%] w-[100vw] h-[80vh] bg-primary/20 blur-[180px] rounded-full"
      />
      
      {/* Liquid Aurora - Silver/Metallic */}
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          x: [0, -40, 0],
          y: [0, -20, 0],
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-10%] w-[90vw] h-[70vh] bg-accent/10 blur-[200px] rounded-full"
      />

      {/* Atmospheric Fog Layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      
      {/* Fine Particles - Soft and Elegant */}
      <div className="absolute inset-0 opacity-[0.15]">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.5 + 0.2
            }}
            animate={{ 
              y: ["-5%", "105%"],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 10
            }}
            className="absolute w-[1px] h-[1px] bg-white rounded-full shadow-[0_0_8px_white]"
          />
        ))}
      </div>

      {/* Radial Depth Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(0,0,0,0.85)_100%)]" />
      
      {/* Subtle Texture */}
      <div className="absolute inset-0 opacity-[0.02] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
