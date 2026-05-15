
"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BioHeaderProps {
  name?: string;
  subtitle?: string;
}

export function BioHeader({ 
  name = "SHANKAR KUMAR", 
  subtitle = "Neural Link Established" 
}: BioHeaderProps) {
  const profileImage = PlaceHolderImages.find(img => img.id === 'shankar-profile');

  return (
    <div className="flex flex-col items-center text-center space-y-12">
      <div className="relative group">
        <motion.div
          animate={{ 
            boxShadow: [
              "0 0 30px rgba(0,255,157,0.3)", 
              "0 0 80px rgba(255,0,0,0.5)", 
              "0 0 30px rgba(157,0,255,0.3)",
              "0 0 30px rgba(0,255,157,0.3)"
            ],
            borderColor: [
              "rgba(0,255,157,0.4)",
              "rgba(255,0,0,0.4)",
              "rgba(157,0,255,0.4)",
              "rgba(0,255,157,0.4)"
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="w-40 h-56 rounded-3xl bg-black border-2 flex items-center justify-center p-1 relative z-10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-accent/10 to-transparent pointer-events-none" />
          <Image
            src={profileImage?.imageUrl || "https://picsum.photos/seed/shankar-kumar/400/600"}
            alt={profileImage?.description || name}
            width={160}
            height={224}
            className="rounded-2xl object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 brightness-90 group-hover:brightness-110 group-hover:scale-105"
            data-ai-hint={profileImage?.imageHint || "man glasses"}
          />
        </motion.div>
        
        {/* Dangerous Orbitals */}
        <div className="absolute inset-[-40px] border border-primary/10 rounded-3xl animate-[spin_40s_linear_infinite] opacity-40" />
        <div className="absolute inset-[-20px] border border-accent/20 rounded-3xl animate-[spin_25s_linear_infinite_reverse] opacity-40" />
        <div className="absolute inset-[-60px] border border-purple-500/10 rounded-full animate-[spin_60s_linear_infinite] opacity-20" />
      </div>

      <div className="space-y-6">
        <motion.h1 
          initial={{ letterSpacing: "2em", opacity: 0 }}
          animate={{ letterSpacing: "0.5em", opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="text-4xl font-black text-white tracking-[0.5em] drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        >
          {name}
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="flex items-center gap-8 justify-center"
        >
          <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-primary/60 to-primary/20" />
          <p className="text-[13px] text-primary tracking-[0.6em] font-black uppercase drop-shadow-[0_0_15px_rgba(0,255,157,0.6)] animate-pulse">
            {subtitle}
          </p>
          <div className="h-[2px] w-16 bg-gradient-to-l from-transparent via-primary/60 to-primary/20" />
        </motion.div>
      </div>
    </div>
  );
}
