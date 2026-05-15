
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
  subtitle = "EXPLORE THE FRONTIER" 
}: BioHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-8">
      {/* Floating Orbital Image */}
      <div className="relative group">
        <motion.div
          animate={{ 
            boxShadow: [
              "0 0 20px rgba(0,229,160,0.1)", 
              "0 0 50px rgba(0,229,160,0.3)", 
              "0 0 20px rgba(0,229,160,0.1)"
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="w-20 h-20 rounded-full bg-black/40 border border-white/10 flex items-center justify-center p-1 relative z-10 overflow-hidden silver-reflection"
        >
          <Image
            src="https://picsum.photos/seed/shankar/400/400"
            alt={name}
            width={80}
            height={80}
            className="rounded-full object-cover w-full h-full grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            data-ai-hint="portrait man"
          />
        </motion.div>
        
        {/* Decorative Ring */}
        <div className="absolute inset-[-10px] border border-primary/10 rounded-full animate-[spin_20s_linear_infinite]" />
        <div className="absolute inset-[-4px] border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
      </div>

      <div className="space-y-3">
        <motion.h1 
          initial={{ letterSpacing: "1em", opacity: 0 }}
          animate={{ letterSpacing: "0.3em", opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="text-2xl font-bold text-white uppercase"
        >
          {name}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="flex items-center gap-4 justify-center"
        >
          <div className="h-[1px] w-6 bg-primary/30" />
          <p className="text-[10px] text-primary tracking-[0.4em] font-semibold uppercase">
            {subtitle}
          </p>
          <div className="h-[1px] w-6 bg-primary/30" />
        </motion.div>
      </div>
    </div>
  );
}
