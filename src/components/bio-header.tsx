"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface BioHeaderProps {
  name?: string;
  subtitle?: string;
}

export function BioHeader({ 
  name = "SERENITY SPA", 
  subtitle = "A HAVEN OF TRANQUILITY" 
}: BioHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-8">
      <div className="relative group">
        <motion.div
          animate={{ 
            boxShadow: [
              "0 0 20px rgba(155,175,165,0.05)", 
              "0 0 40px rgba(155,175,165,0.2)", 
              "0 0 20px rgba(155,175,165,0.05)"
            ]
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="w-24 h-24 rounded-full bg-white border border-primary/10 flex items-center justify-center p-1 relative z-10 overflow-hidden silver-reflection"
        >
          <Image
            src="https://picsum.photos/seed/spa-serenity/400/400"
            alt={name}
            width={96}
            height={96}
            className="rounded-full object-cover w-full h-full opacity-90 grayscale-[0.2] group-hover:grayscale-0 transition-all duration-1000"
            data-ai-hint="spa flowers"
          />
        </motion.div>
        
        <div className="absolute inset-[-12px] border border-primary/5 rounded-full animate-[spin_40s_linear_infinite]" />
        <div className="absolute inset-[-6px] border border-accent/10 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
      </div>

      <div className="space-y-4">
        <motion.h1 
          initial={{ letterSpacing: "1em", opacity: 0 }}
          animate={{ letterSpacing: "0.3em", opacity: 1 }}
          transition={{ duration: 2.5 }}
          className="text-2xl font-bold text-foreground"
        >
          {name}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="flex items-center gap-6 justify-center"
        >
          <div className="h-[1px] w-8 bg-primary/20" />
          <p className="text-[11px] text-primary/70 tracking-[0.4em] font-semibold uppercase">
            {subtitle}
          </p>
          <div className="h-[1px] w-8 bg-primary/20" />
        </motion.div>
      </div>
    </div>
  );
}
