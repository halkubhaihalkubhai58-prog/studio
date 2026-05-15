
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface LinkCardProps {
  name: string;
  url: string;
  icon: React.ReactNode;
  delay?: number;
}

export function LinkCard({ name, url, icon, delay = 0 }: LinkCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: delay,
        ease: "easeOut"
      }}
      className="w-full"
    >
      <a
        href={url}
        className="group relative flex items-center justify-between w-full p-2 h-16 rounded-full border border-white/20 bg-black/40 backdrop-blur-sm hover:bg-white/5 transition-all duration-300"
      >
        {/* Left Icon Circle */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-black text-white border border-white/10">
            {React.cloneElement(icon as React.ReactElement, { size: 20 })}
          </div>
          
          <span className="text-[13px] font-semibold text-white/90 group-hover:text-white transition-colors">
            {name}
          </span>
        </div>

        {/* Right Arrow */}
        <div className="pr-4 text-white/40 group-hover:text-white transition-colors">
          <ChevronDown size={18} />
        </div>
      </a>
    </motion.div>
  );
}
