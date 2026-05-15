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
    <div className="flex flex-col items-center text-center space-y-8">
      <div className="relative group">
        <motion.div
          animate={{ 
            boxShadow: [
              "0 0 20px rgba(0,229,160,0.2)", 
              "0 0 50px rgba(0,229,160,0.5)", 
              "0 0 20px rgba(0,229,160,0.2)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-24 h-24 rounded-full bg-black border-2 border-primary flex items-center justify-center p-1 relative z-10 overflow-hidden"
        >
          <Image
            src="https://picsum.photos/seed/hacker-avatar/400/400"
            alt={name}
            width={96}
            height={96}
            className="rounded-full object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            data-ai-hint="hacker portrait"
          />
        </motion.div>
        
        <div className="absolute inset-[-15px] border border-primary/10 rounded-full animate-[spin_60s_linear_infinite]" />
        <div className="absolute inset-[-8px] border border-primary/20 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
      </div>

      <div className="space-y-4">
        <motion.h1 
          initial={{ letterSpacing: "1em", opacity: 0 }}
          animate={{ letterSpacing: "0.3em", opacity: 1 }}
          transition={{ duration: 2 }}
          className="text-2xl font-bold text-white"
        >
          {name}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center gap-4 justify-center"
        >
          <div className="h-[1px] w-6 bg-primary/30" />
          <p className="text-[11px] text-primary tracking-[0.4em] font-semibold uppercase">
            {subtitle}
          </p>
          <div className="h-[1px] w-6 bg-primary/30" />
        </motion.div>
      </div>
    </div>
  );
}
