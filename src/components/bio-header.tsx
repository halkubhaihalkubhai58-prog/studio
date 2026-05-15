"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BioHeaderProps {
  subtitle?: string;
}

export function BioHeader({ subtitle = "NEURAL NETWORK INTERFACE" }: BioHeaderProps) {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile-logo');

  return (
    <div className="flex flex-col items-center text-center space-y-12">
      <div className="relative animate-float-ai">
        {/* Volumetric Core Glow */}
        <motion.div 
          animate={{ 
            scale: [1, 1.4, 1],
            opacity: [0.4, 0.7, 0.4],
            rotate: [0, 90, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 blur-[80px] rounded-full -z-10" 
        />
        
        {/* Energy Rings */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-6 rounded-full border-[0.5px] border-primary/20 border-dashed" 
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -inset-10 rounded-full border-[0.5px] border-accent/10" 
        />
        
        <motion.div
          initial={{ scale: 0.5, opacity: 0, filter: "blur(20px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ 
            duration: 2,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="relative w-32 h-32 rounded-[3rem] border border-white/10 overflow-hidden bg-black/40 backdrop-blur-3xl shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
        >
          <Image
            src={profileImg?.imageUrl || "https://picsum.photos/seed/shankar-hacker/400/400"}
            alt="Shankar Kumar"
            width={128}
            height={128}
            className="object-cover w-full h-full scale-110 hover:scale-125 transition-transform duration-[2s]"
            data-ai-hint="futuristic persona"
          />
          {/* Glass highlight */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-primary/10 pointer-events-none" />
        </motion.div>
      </div>

      <div className="space-y-6">
        <motion.h1 
          initial={{ opacity: 0, y: 20, letterSpacing: "15px" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "6px" }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-bold text-white uppercase tracking-[0.3em] neural-glow"
        >
          SHANKAR KUMAR
        </motion.h1>
        
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 60, opacity: 1 }}
          transition={{ delay: 1, duration: 2 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 2 }}
          className="text-[12px] font-bold text-primary/60 tracking-[0.5em] uppercase"
        >
          {subtitle}
        </motion.p>
      </div>
    </div>
  );
}
