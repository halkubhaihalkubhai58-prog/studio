"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface LinkCardProps {
  name: string;
  subtitle: string;
  url: string;
  icon: React.ReactNode;
  delay?: number;
}

export function LinkCard({ name, subtitle, url, icon, delay = 0 }: LinkCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: delay,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.02,
        x: 4
      }}
      whileTap={{ scale: 0.98 }}
      className="group relative w-full block"
    >
      <div className="glass-card p-3 rounded-2xl flex items-center justify-between transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(0,229,160,0.2)]">
        <div className="flex items-center gap-4 flex-1">
          {/* Icon Box */}
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/[0.05] text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-black group-hover:shadow-[0_0_15px_rgba(0,229,160,0.5)]">
            {icon}
          </div>
          
          {/* Text Content */}
          <div className="flex flex-col text-left">
            <span className="text-[15px] font-bold tracking-wide text-white font-rajdhani group-hover:text-primary transition-colors">
              {name}
            </span>
            <span className="text-[11px] text-white/40 font-medium tracking-tight group-hover:text-white/60">
              {subtitle}
            </span>
          </div>
        </div>

        {/* Arrow */}
        <div className="text-white/20 group-hover:text-primary transition-all group-hover:translate-x-1 pr-2">
          <ChevronRight size={18} />
        </div>
      </div>
      
      {/* Decorative Glow on Hover */}
      <div className="absolute -inset-1 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10 rounded-2xl" />
    </motion.a>
  );
}