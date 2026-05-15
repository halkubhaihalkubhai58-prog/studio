"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface BioHeaderProps {
  name?: string;
  subtitle?: string;
}

export function BioHeader({ 
  name = "SHANKAR KUMAR", 
  subtitle = "EXPLORE OUR LINKS" 
}: BioHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-10">
      <div className="relative group">
        <motion.div
          animate={{ 
            boxShadow: [
              "0 0 20px rgba(0,255,157,0.2)", 
              "0 0 60px rgba(255,0,0,0.4)", 
              "0 0 20px rgba(157,0,255,0.2)",
              "0 0 20px rgba(0,255,157,0.2)"
            ]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-28 h-28 rounded-2xl bg-black border border-white/10 flex items-center justify-center p-1 relative z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-accent/5 to-transparent pointer-events-none" />
          <Image
            src="https://picsum.photos/seed/hacker-shankar/400/400"
            alt={name}
            width={112}
            height={112}
            className="rounded-xl object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 brightness-75 group-hover:brightness-110"
            data-ai-hint="hacker portrait"
          />
        </motion.div>
        
        {/* Dangerous Orbitals */}
        <div className="absolute inset-[-20px] border border-primary/5 rounded-2xl animate-[spin_30s_linear_infinite] opacity-50" />
        <div className="absolute inset-[-10px] border border-accent/10 rounded-2xl animate-[spin_20s_linear_infinite_reverse] opacity-50" />
      </div>

      <div className="space-y-4">
        <motion.h1 
          initial={{ letterSpacing: "1.5em", opacity: 0 }}
          animate={{ letterSpacing: "0.4em", opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-3xl font-bold text-white tracking-[0.4em]"
        >
          {name}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center gap-6 justify-center"
        >
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-primary/50 to-primary/10" />
          <p className="text-[12px] text-primary tracking-[0.5em] font-black uppercase drop-shadow-[0_0_10px_rgba(0,255,157,0.5)]">
            {subtitle}
          </p>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent via-primary/50 to-primary/10" />
        </motion.div>
      </div>
    </div>
  );
}