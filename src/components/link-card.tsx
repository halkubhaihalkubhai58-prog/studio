
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface LinkCardProps {
  name: string;
  url: string;
  icon: React.ReactNode;
  delay?: number;
}

export function LinkCard({ name, url, icon, delay = 0 }: LinkCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay: delay,
        type: "spring",
        stiffness: 100 
      }}
      whileHover={{ 
        scale: 1.02, 
        transition: { duration: 0.2 } 
      }}
      whileTap={{ 
        scale: 0.98,
        transition: { duration: 0.1 } 
      }}
      className="group relative w-full block"
    >
      <div className="glass-card p-4 rounded-2xl flex items-center justify-between transition-all duration-300 group-hover:border-primary/50 group-hover:neon-border">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-white/5 text-primary group-hover:text-secondary group-hover:bg-white/10 transition-colors shadow-inner">
            {icon}
          </div>
          <span className="text-lg font-bold tracking-wide text-white uppercase group-hover:neon-glow transition-all">
            {name}
          </span>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity text-primary">
          <ExternalLink size={18} />
        </div>
        
        {/* Glow corner elements */}
        <div className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t border-l border-primary/0 group-hover:border-primary transition-colors" />
        <div className="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b border-r border-primary/0 group-hover:border-primary transition-colors" />
      </div>
    </motion.a>
  );
}
