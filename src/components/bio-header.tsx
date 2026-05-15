
"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BioHeaderProps {
  subtitle?: string;
}

export function BioHeader({ subtitle = "Explore My Links" }: BioHeaderProps) {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-logo');

  return (
    <div className="flex flex-col items-center text-center pt-8 pb-10 space-y-6">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          delay: 0.2
        }}
        className="relative"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-full animate-spin-slow blur-sm opacity-50" />
        <div className="relative w-28 h-28 rounded-full border-2 border-white/20 overflow-hidden bg-muted">
          <Image
            src={profileImg?.imageUrl || "https://picsum.photos/seed/shankar/400/400"}
            alt="Shankar"
            fill
            className="object-cover"
            data-ai-hint="hacker profile"
          />
        </div>
      </motion.div>

      <div className="space-y-2">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase italic"
        >
          shankar<span className="text-primary">.creates</span>.in
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10"
        >
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
