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

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), { stiffness: 100, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 30 });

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
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 1.5, 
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
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative block w-full holographic-shimmer"
      >
        <div className="ai-glass p-5 rounded-[2.5rem] flex items-center justify-between transition-all duration-1000 group-hover:border-primary/40">
          <div className="flex items-center gap-6 flex-1" style={{ transform: "translateZ(50px)" }}>
            {/* Holographic Icon Hub */}
            <div className="w-16 h-16 flex items-center justify-center rounded-3xl bg-white/[0.02] text-primary relative overflow-hidden transition-all duration-700 group-hover:bg-primary group-hover:text-black group-hover:shadow-[0_0_30px_rgba(0,255,160,0.4)]">
              {React.cloneElement(icon as React.ReactElement, { size: 28, strokeWidth: 1.2 })}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            {/* Text Identity */}
            <div className="flex flex-col text-left">
              <span className="text-[18px] font-bold tracking-[0.05em] text-white/90 group-hover:text-white transition-colors duration-700">
                {name}
              </span>
              <span className="text-[12px] text-white/40 font-semibold tracking-[0.2em] uppercase mt-0.5 group-hover:text-primary transition-colors duration-700">
                {subtitle}
              </span>
            </div>
          </div>

          {/* AI Navigation Indicator */}
          <div className="w-10 h-10 flex items-center justify-center text-white/10 group-hover:text-primary transition-all duration-700 group-hover:translate-x-2" style={{ transform: "translateZ(30px)" }}>
            <ChevronRight size={22} strokeWidth={1} />
          </div>
        </div>
        
        {/* Ambient Light Spill */}
        <div className="absolute -inset-4 bg-primary/5 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10 rounded-full" />
      </motion.a>
    </motion.div>
  );
}
