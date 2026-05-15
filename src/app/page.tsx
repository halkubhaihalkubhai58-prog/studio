"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Send, Linkedin, Globe, MessageCircle } from 'lucide-react';
import { BioHeader } from '@/components/bio-header';
import { LinkCard } from '@/components/link-card';
import { CyberBackground } from '@/components/cyber-background';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden flex justify-center bg-black">
      <Toaster />
      <CyberBackground />

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 w-full max-w-[480px] px-6 pt-20 pb-20 flex flex-col items-center"
      >
        <BioHeader 
          name="SHANKAR KUMAR"
          subtitle="EXPLORE OUR LINKS" 
        />

        <div className="flex flex-col gap-5 mt-16 w-full relative">
          <LinkCard
            name="ANDROID HACKING COURSE"
            subtitle="BUY NOW"
            url="https://your-course-link.com"
            icon={<GraduationCap />}
            delay={0.2}
          />
          <LinkCard
            name="TELEGRAM CHANNEL"
            subtitle="JOIN FOR FREE TIPS"
            url="https://t.me/shankarcreates"
            icon={<Send />}
            delay={0.4}
          />
          <LinkCard
            name="LINKEDIN"
            subtitle="CONNECT PROFESSIONALLY"
            url="https://linkedin.com/in/shankar"
            icon={<Linkedin />}
            delay={0.6}
          />
          <LinkCard
            name="WEBSITE"
            subtitle="YOURWEBSITE.COM"
            url="https://yourwebsite.com"
            icon={<Globe />}
            delay={0.8}
          />
          <LinkCard
            name="WHATSAPP CHANNEL"
            subtitle="UPDATES & SUPPORT"
            url="https://wa.me/91"
            icon={<MessageCircle />}
            delay={1.0}
          />
        </div>

        <footer className="mt-24 text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 2 }}
            className="text-[10px] text-white tracking-[0.5em] uppercase font-light"
          >
            © Shankar Kumar // 2024
          </motion.p>
        </footer>
      </motion.div>
    </main>
  );
}
