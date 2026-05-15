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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: delay,
      }}
      whileHover={{ 
        y: -2,
      }}
      className="group relative w-full block"
    >
      <div className="relative overflow-hidden bg-white/[0.03] border border-white/[0.08] p-3 rounded-xl flex items-center justify-between transition-all duration-300 group-hover:bg-white/[0.05] group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(0,229,160,0.15)]">
        <div className="flex items-center gap-4 flex-1">
          {/* Icon Box */}
          <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-white/[0.05] text-primary transition-colors group-hover:bg-primary group-hover:text-black">
            {icon}
          </div>
          
          {/* Text Content */}
          <div className="flex flex-col text-left">
            <span className="text-[15px] font-bold tracking-wide text-white font-rajdhani">
              {name}
            </span>
            <span className="text-[11px] text-white/40 font-medium tracking-tight">
              {subtitle}
            </span>
          </div>
        </div>

        {/* Arrow */}
        <div className="text-white/20 group-hover:text-primary transition-colors pr-2">
          <ChevronRight size={18} />
        </div>
      </div>
    </motion.a>
  );
}