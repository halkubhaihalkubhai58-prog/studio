"use client";

import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface LinkCardProps {
  name: string;
  subtitle?: string;
  url: string;
  icon: React.ReactNode;
  delay?: number;
}

export function LinkCard({ name, subtitle, url, icon, delay = 0 }: LinkCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ["-30%", "30%"]);
  const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ["-30%", "30%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: [0.2, 0, 0.2, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="w-full perspective-[1200px] group khatarnak-border rounded-xl"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full luxury-glass rounded-xl p-6 silver-reflection transition-all duration-700 hover:border-white/30 hover:bg-white/10 group-hover:shadow-[0_0_40px_rgba(0,255,157,0.2)] overflow-hidden"
      >
        {/* Dynamic Multi-Color Neural Glow */}
        <motion.div 
          style={{ x: glowX, y: glowY }}
          className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-accent/10 to-transparent blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" 
        />

        <div className="flex items-center gap-7 relative z-10" style={{ transform: "translateZ(80px)" }}>
          <div className="w-16 h-16 rounded-xl bg-black/60 flex items-center justify-center text-primary border border-white/10 group-hover:scale-110 group-hover:text-white group-hover:bg-primary/30 transition-all duration-700 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50" />
            {React.cloneElement(icon as React.ReactElement, { size: 30, strokeWidth: 1.2 })}
          </div>

          <div className="flex flex-col text-left">
            <span className="text-[11px] text-primary group-hover:text-accent tracking-[0.4em] font-black uppercase mb-1.5 opacity-90 transition-all duration-700 drop-shadow-[0_0_8px_rgba(0,255,157,0.3)]">
              {subtitle}
            </span>
            <span className="text-lg font-bold text-white tracking-[0.2em] uppercase group-hover:tracking-[0.3em] transition-all duration-700">
              {name}
            </span>
          </div>

          <div className="ml-auto opacity-20 group-hover:opacity-100 group-hover:translate-x-3 transition-all duration-700">
            <ChevronRight className="text-primary group-hover:text-white" size={24} />
          </div>
        </div>
        
        {/* Hacker Scanline Detail */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </a>
    </motion.div>
  );
}
