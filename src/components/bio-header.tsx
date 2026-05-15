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
          className="relative w-20 h-20 rounded-full border-2 border-primary overflow-hidden bg-muted shadow-[0_0_15px_rgba(0,229,160,0.3)]"
        >
          <Image
            src={profileImg?.imageUrl || "https://picsum.photos/seed/shankar/400/400"}
            alt="Shankar Kumar"
            fill
            className="object-cover object-top"
            data-ai-hint="shankar profile"
          />
        </motion.div>
      </div>

      <div className="space-y-1 mt-2">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl font-bold tracking-[3px] text-white uppercase"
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