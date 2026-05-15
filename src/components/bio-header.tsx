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
    <div className="flex flex-col items-center text-center space-y-4">
      <div className="relative">
        {/* Radial glow background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/20 blur-[60px] rounded-full -z-10" />
        
        {/* Animated pulsing ring */}
        <div className="absolute -inset-2 rounded-full border border-primary/30 animate-pulse-ring" />
        <div className="absolute -inset-4 rounded-full border border-primary/10 animate-pulse-ring delay-75" />
        
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            type: "spring",
            stiffness: 260,
            damping: 20 
          }}
          className="relative w-24 h-24 rounded-full border-2 border-primary overflow-hidden bg-black shadow-[0_0_30px_rgba(0,229,160,0.4)]"
        >
          <Image
            src={profileImg?.imageUrl || "https://picsum.photos/seed/shankar-hacker/400/400"}
            alt="Shankar Kumar"
            width={96}
            height={96}
            className="object-cover"
            data-ai-hint="cyberpunk hacker"
          />
        </motion.div>
      </div>

      <div className="space-y-1 mt-4">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold tracking-[6px] text-white uppercase neon-glow"
        >
          SHANKAR KUMAR
        </motion.h1>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 40 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="h-[2px] bg-primary mx-auto mb-2"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-[13px] font-semibold text-primary/60 tracking-[0.2em] font-rajdhani uppercase"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}