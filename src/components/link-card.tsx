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

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 60, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 60, damping: 30 });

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
      initial={{ opacity: 0, y: 80, scale: 0.95, filter: "blur(20px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ 
        duration: 2.5, 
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
        className="group relative block w-full silver-reflection"
      >
        <div className="luxury-glass p-8 rounded-[3rem] flex items-center justify-between transition-all duration-1000 group-hover:border-white/10">
          <div className="flex items-center gap-8 flex-1" style={{ transform: "translateZ(80px)" }}>
            {/* Minimal Icon Core */}
            <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-white/[0.01] text-accent/20 relative overflow-hidden transition-all duration-1000 group-hover:text-primary group-hover:bg-white/[0.03]">
              {React.cloneElement(icon as React.ReactElement, { size: 28, strokeWidth: 1 })}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            
            {/* Text Identity */}
            <div className="flex flex-col text-left">
              <span className="text-xl font-bold tracking-[0.03em] text-white/80 group-hover:text-white transition-colors duration-1000">
                {name}
              </span>
              <span className="text-[11px] text-white/20 font-semibold tracking-[0.2em] uppercase mt-2 group-hover:text-primary/40 transition-colors duration-1000">
                {subtitle}
              </span>
            </div>
          </div>

          {/* Luxury Navigation Indicator */}
          <div className="w-12 h-12 flex items-center justify-center text-white/5 group-hover:text-primary transition-all duration-1000 group-hover:translate-x-2" style={{ transform: "translateZ(50px)" }}>
            <ChevronRight size={24} strokeWidth={1} />
          </div>
        </div>
        
        {/* Soft Ambient Depth Glow */}
        <div className="absolute -inset-4 bg-primary/5 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10 rounded-full" />
      </motion.a>
    </motion.div>
  );
}
