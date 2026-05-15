"use client";

import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface LinkCardProps {
  name: string;
  subtitle: string;
  url: string;
  icon: React.ReactNode;
  delay?: number;
}

export function LinkCard({ name, subtitle, url, icon, delay = 0 }: LinkCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 90, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 90, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 2, 
        delay: delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="perspective-container w-full"
    >
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="group relative block w-full silver-reflection"
      >
        <div className="luxury-glass p-6 rounded-[2.5rem] flex items-center justify-between transition-all duration-1000 group-hover:border-primary/20">
          <div className="flex items-center gap-7 flex-1" style={{ transform: "translateZ(60px)" }}>
            {/* Minimal Icon Core */}
            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/[0.02] text-accent/40 relative overflow-hidden transition-all duration-700 group-hover:text-primary group-hover:bg-white/[0.05]">
              {React.cloneElement(icon as React.ReactElement, { size: 24, strokeWidth: 1 })}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            {/* Text Identity */}
            <div className="flex flex-col text-left">
              <span className="text-[17px] font-semibold tracking-[0.02em] text-white/90 group-hover:text-white transition-colors duration-700">
                {name}
              </span>
              <span className="text-[11px] text-white/30 font-medium tracking-[0.15em] uppercase mt-1 group-hover:text-primary/60 transition-colors duration-700">
                {subtitle}
              </span>
            </div>
          </div>

          {/* Navigation Indicator */}
          <div className="w-10 h-10 flex items-center justify-center text-white/10 group-hover:text-primary transition-all duration-700 group-hover:translate-x-1" style={{ transform: "translateZ(40px)" }}>
            <ChevronRight size={20} strokeWidth={1} />
          </div>
        </div>
        
        {/* Subtle Depth Shadow */}
        <div className="absolute -inset-2 bg-black/20 blur-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10 rounded-full" />
      </motion.a>
    </motion.div>
  );
}
