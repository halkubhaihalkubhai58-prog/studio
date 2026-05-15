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

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);
  const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ["-20%", "20%"]);
  const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ["-20%", "20%"]);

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
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0, 0.2, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="w-full perspective-[1200px] group khatarnak-border rounded-xl"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full luxury-glass rounded-xl p-5 silver-reflection transition-all duration-500 hover:border-white/20 hover:bg-white/10 group-hover:shadow-[0_0_30px_rgba(0,255,157,0.15)] overflow-hidden"
      >
        {/* Dynamic Inner Glow */}
        <motion.div 
          style={{ x: glowX, y: glowY }}
          className="absolute inset-0 bg-primary/10 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
        />

        <div className="flex items-center gap-6 relative z-10" style={{ transform: "translateZ(60px)" }}>
          <div className="w-14 h-14 rounded-lg bg-black/40 flex items-center justify-center text-primary border border-white/5 group-hover:scale-110 group-hover:text-white group-hover:bg-primary/20 transition-all duration-500 shadow-inner">
            {React.cloneElement(icon as React.ReactElement, { size: 26, strokeWidth: 1.5 })}
          </div>

          <div className="flex flex-col text-left">
            <span className="text-[10px] text-primary group-hover:text-accent tracking-[0.3em] font-bold uppercase mb-1 opacity-80 transition-colors duration-500">
              {subtitle}
            </span>
            <span className="text-base font-bold text-white tracking-[0.15em] uppercase">
              {name}
            </span>
          </div>

          <div className="ml-auto opacity-30 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500">
            <ChevronRight className="text-primary group-hover:text-white" size={20} />
          </div>
        </div>
      </a>
    </motion.div>
  );
}