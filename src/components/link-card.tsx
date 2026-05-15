
"use client";

import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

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

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ 
        duration: 1.5, 
        delay: delay,
        ease: [0.2, 0, 0.2, 1]
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full relative group"
    >
      <a
        href={url}
        className="block w-full luxury-glass rounded-2xl p-5 silver-reflection transition-all duration-500 hover:scale-[1.02]"
      >
        <div className="flex items-center gap-6" style={{ transform: "translateZ(50px)" }}>
          {/* Holographic Icon Container */}
          <div className="relative">
            <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-primary group-hover:text-white transition-colors duration-500 relative z-10">
              {React.cloneElement(icon as React.ReactElement, { size: 24, strokeWidth: 1.5 })}
            </div>
            <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-xl" />
          </div>

          <div className="flex flex-col text-left space-y-1">
            <span className="text-[11px] text-primary/60 tracking-[0.3em] font-bold uppercase">
              {subtitle}
            </span>
            <span className="text-sm font-semibold text-white tracking-widest uppercase">
              {name}
            </span>
          </div>

          <div className="ml-auto opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
            <div className="w-8 h-[1px] bg-primary" />
          </div>
        </div>
      </a>
      
      {/* Dynamic Floor Shadow */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-black/40 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}
