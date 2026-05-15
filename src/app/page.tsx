
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Send, Linkedin, Globe, MessageCircle } from 'lucide-react';
import { BioHeader } from '@/components/bio-header';
import { LinkCard } from '@/components/link-card';
import { CyberBackground } from '@/components/cyber-background';
import { Toaster } from '@/components/ui/toaster';
import { BioMetaGenerator } from '@/components/bio-meta-generator';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden flex justify-center bg-black selection:bg-primary/30">
      <Toaster />
      <CyberBackground />

      {/* Cinematic Reveal Overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] bg-black pointer-events-none"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 4, ease: [0.2, 0, 0.2, 1] }}
        className="relative z-10 w-full max-w-[480px] px-6 pt-24 pb-20 flex flex-col items-center perspective-container"
      >
        <BioHeader 
          name="SHANKAR KUMAR"
          subtitle="EXPLORE THE FRONTIER" 
        />

        <div className="flex flex-col gap-6 mt-16 w-full relative">
          {/* Dimensional Light Beam */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[1px] h-[100px] bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
          
          <LinkCard
            name="ANDROID HACKING COURSE"
            subtitle="SECURE YOUR FUTURE"
            url="#"
            icon={<Shield />}
            delay={1.2}
          />
          <LinkCard
            name="TELEGRAM CHANNEL"
            subtitle="NEURAL NETWORK UPDATES"
            url="#"
            icon={<Send />}
            delay={1.4}
          />
          <LinkCard
            name="LINKEDIN"
            subtitle="PROFESSIONAL SYNC"
            url="#"
            icon={<Linkedin />}
            delay={1.6}
          />
          <LinkCard
            name="WEBSITE"
            subtitle="CENTRAL HUB"
            url="#"
            icon={<Globe />}
            delay={1.8}
          />
          <LinkCard
            name="WHATSAPP"
            subtitle="DIRECT UPLINK"
            url="#"
            icon={<MessageCircle />}
            delay={2.0}
          />
        </div>

        <BioMetaGenerator onGenerate={(data) => console.log('AI Sync:', data)} />

        <footer className="mt-24 text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 3 }}
            className="text-[10px] text-white tracking-[0.5em] uppercase font-light"
          >
            © Shankar Kumar // 2050 Protocol
          </motion.p>
        </footer>
      </motion.div>
    </main>
  );
}
