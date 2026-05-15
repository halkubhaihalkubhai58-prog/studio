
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
        {/* Animated pulsing ring */}
        <div className="absolute -inset-1 rounded-full border border-primary/40 animate-pulse-ring" />
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-24 h-24 rounded-full border-2 border-primary overflow-hidden bg-muted shadow-[0_0_20px_rgba(0,229,160,0.4)]"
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

      <div className="space-y-1 mt-2">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold tracking-[4px] text-white uppercase neon-glow"
        >
          SHANKAR KUMAR
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[13px] font-medium text-white/45 tracking-wider font-rajdhani"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
