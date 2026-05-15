"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BioHeaderProps {
  subtitle?: string;
}

export function BioHeader({ subtitle = "Digital Presence Redefined" }: BioHeaderProps) {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-logo');

  return (
    <div className="flex flex-col items-center text-center space-y-8">
      <div className="relative">
        {/* Soft Ambient Glow */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-primary/20 blur-[60px] rounded-full -z-10" 
        />
        
        {/* Luxury Ring */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute -inset-3 rounded-full border border-primary/20" 
        />
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0, filter: "blur(10px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ 
            type: "spring",
            stiffness: 60,
            damping: 20,
            delay: 0.3
          }}
          className="relative w-24 h-24 rounded-full border border-white/10 overflow-hidden bg-black/40 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
        >
          <Image
            src={profileImg?.imageUrl || "https://picsum.photos/seed/shankar-hacker/400/400"}
            alt="Shankar Kumar"
            width={96}
            height={96}
            className="object-cover w-full h-full"
            data-ai-hint="premium person"
          />
          {/* Subtle glass reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
        </motion.div>
      </div>

      <div className="space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: 10, letterSpacing: "8px" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "4px" }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl font-bold text-white uppercase premium-glow tracking-[0.2em]"
        >
          SHANKAR KUMAR
        </motion.h1>
        
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 40, opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1.5 }}
          className="text-[13px] font-semibold text-white/40 tracking-[0.3em] uppercase"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}