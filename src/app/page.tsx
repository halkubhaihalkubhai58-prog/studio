"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Send, Linkedin, MessageCircle, Twitter } from 'lucide-react';
import { BioHeader } from '@/components/bio-header';
import { LinkCard } from '@/components/link-card';
import { BioMetaGenerator } from '@/components/bio-meta-generator';
import type { GenerateBioDescriptionsOutput } from '@/ai/flows/generate-bio-descriptions';
import { Toaster } from '@/components/ui/toaster';
import { CyberBackground } from '@/components/cyber-background';

export default function Home() {
  const [aiContent, setAiContent] = useState<GenerateBioDescriptionsOutput | null>(null);

  const links = [
    { 
      id: 'course',
      name: 'Android Hacking Full Course', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('COURSE'))?.description || "Master the art of mobile security",
      url: 'https://your-course-link.com', 
      icon: <Smartphone size={24} />, 
    },
    { 
      id: 'tg',
      name: 'Telegram Channel', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TELEGRAM'))?.description || "Join 50k+ hackers for daily tips",
      url: 'https://t.me/YOUR_CHANNEL', 
      icon: <Send size={24} />, 
    },
    { 
      id: 'li',
      name: 'LinkedIn', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('LINKEDIN'))?.description || "Professional network & insights",
      url: 'https://linkedin.com/in/YOUR_ID', 
      icon: <Linkedin size={24} />, 
    },
    { 
      id: 'wa',
      name: 'Whatsapp Channel', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('WHATSAPP'))?.description || "Direct updates & quick links",
      url: 'https://wa.me/91XXXXXXXXXX', 
      icon: <MessageCircle size={24} />, 
    },
    { 
      id: 'tw',
      name: 'Twitter / X', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TWITTER'))?.description || "Latest tech news & threads",
      url: 'https://twitter.com/YOUR_ID', 
      icon: <Twitter size={24} />, 
    },
  ];

  return (
    <main className="min-h-screen relative selection:bg-primary selection:text-black overflow-hidden">
      <CyberBackground />
      <Toaster />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 1.5, 
          ease: [0.22, 1, 0.36, 1], // Custom cinematic cubic-bezier
          delay: 0.2 
        }}
        className="relative z-10 max-w-[480px] mx-auto px-6 pt-16 pb-20"
      >
        <BioHeader subtitle={aiContent?.subtitle || "Digital Security Specialist & Mentor"} />

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-col gap-4 mt-12"
        >
          {links.map((link, index) => (
            <LinkCard
              key={link.id}
              name={link.name}
              subtitle={link.subtitle}
              url={link.url}
              icon={link.icon}
              delay={1 + index * 0.1}
            />
          ))}
        </motion.div>

        <BioMetaGenerator onGenerate={(data) => setAiContent(data)} />

        <footer className="mt-24 text-center opacity-30">
          <p className="text-[10px] text-white font-semibold tracking-[0.4em] uppercase">
            © Shankar Kumar | Established 2024
          </p>
        </footer>
      </motion.div>
      
      {/* Ambient Radial Entrance Glow */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_30%,rgba(0,229,160,0.05)_0%,transparent_60%)] z-5"
      />
    </main>
  );
}
