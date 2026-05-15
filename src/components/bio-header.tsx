"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BioHeaderProps {
  subtitle?: string;
}

export function BioHeader({ subtitle = "LUXURY AI INTERFACE" }: BioHeaderProps) {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-logo');

  return (
    <div className="flex flex-col items-center text-center space-y-12">
      <div className="relative animate-float-luxury">
        {/* Volumetric Emerald Core */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 blur-[100px] rounded-full -z-10" 
        />
        
        {/* Soft Ambient Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-4 rounded-full border-[1px] border-white/5" 
        />
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0, filter: "blur(30px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ 
            duration: 2.5,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="relative w-28 h-28 rounded-full border border-white/10 overflow-hidden bg-black/40 backdrop-blur-3xl shadow-[0_40px_80px_rgba(0,0,0,0.9)]"
        >
          <Image
            src={profileImg?.imageUrl || "https://picsum.photos/seed/shankar-hacker/400/400"}
            alt="Shankar Kumar"
            width={112}
            height={112}
            className="object-cover w-full h-full scale-105 hover:scale-115 transition-transform duration-[3s]"
            data-ai-hint="luxury portrait"
          />
          {/* Subtle lighting shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-primary/5 pointer-events-none" />
        </motion.div>
      </div>

      <div className="space-y-6">
        <motion.h1 
          initial={{ opacity: 0, y: 30, letterSpacing: "12px" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "4px" }}
          transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl font-bold text-white uppercase tracking-[0.2em] emerald-glow"
        >
          SHANKAR KUMAR
        </motion.h1>
        
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 40, opacity: 1 }}
          transition={{ delay: 1.5, duration: 2.5 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 2.5 }}
          className="text-[11px] font-semibold text-white/40 tracking-[0.4em] uppercase"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
