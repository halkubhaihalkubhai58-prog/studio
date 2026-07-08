
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Send, Facebook, Mail, MessageCircle } from 'lucide-react';
import { BioHeader } from '@/components/bio-header';
import { LinkCard } from '@/components/link-card';
import { CyberBackground } from '@/components/cyber-background';
import { Toaster } from '@/components/ui/toaster';
import { BioMetaGenerator } from '@/components/bio-meta-generator';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const TiktokIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className="w-5 h-5"
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.59-1.01V14.5c0 1.5-.18 3.05-.8 4.43-.65 1.51-1.8 2.85-3.26 3.63-1.46.8-3.18 1.05-4.8 1.05-1.63 0-3.35-.25-4.81-1.05-1.46-.78-2.61-2.12-3.26-3.63-.62-1.38-.8-2.93-.8-4.43s.18-3.05.8-4.43c.65-1.51 1.8-2.85 3.26-3.63 1.46-.8 3.18-1.05 4.8-1.05 1.06 0 2.12.11 3.14.33V6.2c-1.25-.45-2.5-.54-3.75-.54-2.5 0-4.5 2-4.5 4.5s2 4.5 4.5 4.5c1.06 0 2.12-.11 3.14-.33V.02z"/>
  </svg>
);

export default function Home() {
  const profileData = PlaceHolderImages.find(img => img.id === 'shankar-profile');

  return (
    <main className="min-h-screen relative overflow-hidden flex justify-center bg-black">
      <Toaster />
      <div className="scanning-line" />
      <CyberBackground />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: [0, 0.2, 0] }}
        transition={{ duration: 3, times: [0, 0.5, 1], ease: "easeOut" }}
        className="fixed inset-0 z-0 bg-primary/20 blur-[180px] rounded-full pointer-events-none"
      />

      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(15px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        transition={{ 
          duration: 1.8, 
          ease: [0.23, 1, 0.32, 1]
        }}
        className="relative z-10 w-full max-w-[480px] px-6 pt-20 pb-20 flex flex-col items-center"
      >
        <BioHeader 
          name="SHANKAR KUMAR"
          subtitle={profileData?.description || "Neural Link Established"} 
        />

        <div className="flex flex-col gap-6 mt-16 w-full relative">
          <LinkCard
            name="TIKTOK ID"
            subtitle="HACKER VIBE"
            url="https://www.tiktok.com/@shankarrs57?_r=1&_t=ZS-96OL1scfgPv"
            icon={<TiktokIcon />}
            delay={0.2}
          />
          <LinkCard
            name="TELEGRAM MASSAGE"
            subtitle="TAP To MASSAGE"
            url="https://t.me/Davil_8808"
            icon={<Send />}
            delay={0.4}
          />
          <LinkCard
            name="FACEBOOK"
            subtitle="CONNECT NETWORK"
            url="https://www.facebook.com/share/19ujmcuSFq/"
            icon={<Facebook />}
            delay={0.6}
          />
          <LinkCard
            name="GMAIL"
            subtitle="ENCRYPTED MAIL"
            url="mailto:sk3255943@gmail.com"
            icon={<Mail />}
            delay={0.8}
          />
          <LinkCard
            name="WHATSAPP"
            subtitle="SECURE CHAT"
            url="https://wa.me/918810723992"
            icon={<MessageCircle />}
            delay={1.0}
          />
        </div>

        <BioMetaGenerator onGenerate={(data) => console.log('AI Sync:', data)} />

        <footer className="mt-24 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 2.5 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-primary/50 to-transparent mb-4" />
            <p className="text-[10px] text-white tracking-[0.8em] uppercase font-bold">
              © SHANKAR KUMAR // TERMINAL 2024
            </p>
          </motion.div>
        </footer>
      </motion.div>
    </main>
  );
}
