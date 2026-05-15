"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BioHeaderProps {
  subtitle?: string;
}

export function BioHeader({ subtitle = "LUXURY DIGITAL PORTFOLIO" }: BioHeaderProps) {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-logo');

  return (
    <div className="flex flex-col items-center text-center space-y-16">
      <div className="relative animate-float-luxury">
        {/* Volumetric Emerald Aura */}
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[120px] rounded-full -z-10" 
        />
        
        {/* Minimal Crystal Frame */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, filter: "blur(40px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ 
            duration: 3,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="relative w-32 h-32 rounded-full border border-white/[0.08] overflow-hidden bg-white/[0.02] backdrop-blur-3xl shadow-[0_50px_100px_rgba(0,0,0,0.9)]"
        >
          <Image
            src={profileImg?.imageUrl || "https://picsum.photos/seed/shankar-hacker/400/400"}
            alt="Shankar Kumar"
            width={128}
            height={128}
            className="object-cover w-full h-full scale-105 transition-transform duration-[5s] hover:scale-110"
            data-ai-hint="luxury portrait"
          />
          {/* Soft environmental reflection */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-primary/5 pointer-events-none" />
        </motion.div>
      </div>

      <div className="space-y-8">
        <motion.h1 
          initial={{ opacity: 0, y: 40, letterSpacing: "20px" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "8px" }}
          transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-bold text-white uppercase tracking-[0.4em] emerald-glow"
        >
          SHANKAR KUMAR
        </motion.h1>
        
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 60, opacity: 1 }}
          transition={{ delay: 2, duration: 3 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mx-auto"
        />

        <motion.p
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.5, duration: 3 }}
          className="text-[12px] font-semibold text-white/30 tracking-[0.6em] uppercase"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
