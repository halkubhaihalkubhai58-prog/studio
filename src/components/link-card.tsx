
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
      transition={{ duration: 1.2, delay, ease: [0.2, 0, 0.2, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="w-full perspective-[1000px] group"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full luxury-glass rounded-2xl p-4 silver-reflection transition-all duration-500 hover:border-primary/40 hover:bg-white/10"
      >
        <div className="flex items-center gap-5" style={{ transform: "translateZ(50px)" }}>
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-500">
            {React.cloneElement(icon as React.ReactElement, { size: 22, strokeWidth: 1.5 })}
          </div>

          <div className="flex flex-col text-left">
            <span className="text-[10px] text-primary tracking-[0.2em] font-bold uppercase mb-0.5 opacity-70">
              {subtitle}
            </span>
            <span className="text-sm font-bold text-white tracking-widest uppercase">
              {name}
            </span>
          </div>

          <div className="ml-auto opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
            <ChevronRight className="text-primary" size={18} />
          </div>
        </div>
      </a>
    </motion.div>
  );
}
