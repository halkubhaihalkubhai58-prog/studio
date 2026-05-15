
"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function CinematicLoader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center p-6 text-primary"
        >
          <div className="w-full max-w-xs space-y-4">
            <div className="font-mono text-xs space-y-1 opacity-70">
              <p>SYSTEM BOOT: v4.2.0-hexpulse</p>
              <p>ENCRYPTION: AES-256-GCM</p>
              <p>INITIALIZING INTERFACE...</p>
            </div>
            
            <div className="relative h-1 bg-white/5 overflow-hidden rounded-full">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            
            <div className="flex justify-between items-center font-bold tracking-widest text-sm uppercase">
              <span>Status</span>
              <span>{Math.floor(progress)}%</span>
            </div>
          </div>
          
          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute bottom-10 text-[10px] font-mono tracking-[0.3em] uppercase"
          >
            Awaiting Command
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
