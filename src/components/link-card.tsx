"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface LinkCardProps {
  name: string;
  subtitle?: string;
  url: string;
  icon: React.ReactNode;
  delay?: number;
}

export function LinkCard({ name, subtitle, url, icon, delay = 0 }: LinkCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 1.2, 
        delay: delay,
        ease: [0.2, 0, 0.2, 1]
      }}
      className="w-full relative group"
    >
      <a
        href={url}
        className="block w-full luxury-glass rounded-full p-4 silver-reflection transition-all duration-500 hover:bg-white/60 hover:-translate-y-1"
      >
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-500">
            {React.cloneElement(icon as React.ReactElement, { size: 20, strokeWidth: 1.2 })}
          </div>

          <div className="flex flex-col text-left">
            <span className="text-[9px] text-primary/50 tracking-[0.25em] font-bold uppercase mb-0.5">
              {subtitle}
            </span>
            <span className="text-xs font-semibold text-foreground tracking-widest uppercase">
              {name}
            </span>
          </div>

          <div className="ml-auto opacity-0 group-hover:opacity-30 transition-opacity">
            <div className="w-6 h-[1px] bg-primary" />
          </div>
        </div>
      </a>
    </motion.div>
  );
}
