"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BioHeaderProps {
  subtitle?: string;
}

export function BioHeader({ subtitle = "Explore Our Links" }: BioHeaderProps) {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-logo');

  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <div className="relative">
        {/* Soft Radial glow behind profile */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 blur-[80px] rounded-full -z-10" />
        
        {/* Animated pulsing ring with softer glow */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="absolute -inset-2 rounded-full border border-primary/20 animate-pulse-ring" 
        />
        
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            type: "spring",
            stiffness: 100,
            damping: 15,
            delay: 0.5
          }}
          className="relative w-20 h-20 rounded-full border border-primary/40 overflow-hidden bg-black shadow-[0_0_40px_rgba(0,229,160,0.2)]"
        >
          <Image
            src={profileImg?.imageUrl || "https://picsum.photos/seed/shankar-hacker/400/400"}
            alt="Shankar Kumar"
            width={80}
            height={80}
            className="object-cover"
            data-ai-hint="cyberpunk hacker"
          />
        </motion.div>
      </div>

      <div className="space-y-3">
        <motion.h1 
          initial={{ opacity: 0, letterSpacing: "12px" }}
          animate={{ opacity: 1, letterSpacing: "3px" }}
          transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
          className="text-xl font-bold text-white uppercase neon-glow"
        >
          SHANKAR KUMAR
        </motion.h1>
        
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 30, opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="h-[1px] bg-primary/40 mx-auto"
        />

        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-[12px] font-medium text-white/45 tracking-[0.25em] font-rajdhani uppercase"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
