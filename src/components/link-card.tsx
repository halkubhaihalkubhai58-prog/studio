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

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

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
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 1.2, 
        delay: delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className="perspective-1000 w-full"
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
        className="group relative block w-full shimmer"
      >
        <div className="glass-card p-4 rounded-3xl flex items-center justify-between transition-all duration-700 group-hover:border-primary/30">
          <div className="flex items-center gap-5 flex-1" style={{ transform: "translateZ(30px)" }}>
            {/* Minimal Icon Box */}
            <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/[0.03] text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-black group-hover:shadow-[0_0_20px_rgba(0,229,160,0.4)]">
              {React.cloneElement(icon as React.ReactElement, { size: 24, strokeWidth: 1.5 })}
            </div>
            
            {/* Text Content */}
            <div className="flex flex-col text-left">
              <span className="text-[16px] font-bold tracking-wider text-white transition-colors duration-500 group-hover:text-primary">
                {name}
              </span>
              <span className="text-[11px] text-white/30 font-medium tracking-widest uppercase transition-colors duration-500 group-hover:text-white/60">
                {subtitle}
              </span>
            </div>
          </div>

          {/* Arrow */}
          <div className="text-white/10 group-hover:text-primary transition-all duration-500 group-hover:translate-x-1 pr-1" style={{ transform: "translateZ(20px)" }}>
            <ChevronRight size={20} strokeWidth={1} />
          </div>
        </div>
        
        {/* Luxury Reflection Glow */}
        <div className="absolute -inset-2 bg-primary/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 rounded-3xl" />
      </motion.a>
    </motion.div>
  );
}