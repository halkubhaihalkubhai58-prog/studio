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
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('COURSE'))?.description || "Master Luxury Cyber Skills",
      url: 'https://your-course-link.com', 
      icon: <Smartphone />, 
    },
    { 
      id: 'tg',
      name: 'Telegram Premium', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TELEGRAM'))?.description || "Elite Security Insights",
      url: 'https://t.me/YOUR_CHANNEL', 
      icon: <Send />, 
    },
    { 
      id: 'li',
      name: 'LinkedIn Network', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('LINKEDIN'))?.description || "Professional Excellence",
      url: 'https://linkedin.com/in/YOUR_ID', 
      icon: <Linkedin />, 
    },
    { 
      id: 'wa',
      name: 'WhatsApp Concierge', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('WHATSAPP'))?.description || "Direct Priority Access",
      url: 'https://wa.me/91XXXXXXXXXX', 
      icon: <MessageCircle />, 
    },
    { 
      id: 'tw',
      name: 'Global Feed', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TWITTER'))?.description || "Intelligence & Threads",
      url: 'https://twitter.com/YOUR_ID', 
      icon: <Twitter />, 
    },
  ];

  return (
    <main className="min-h-screen relative selection:bg-primary selection:text-black overflow-hidden flex justify-center">
      <CyberBackground />
      <Toaster />

      <motion.div 
        initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ 
          duration: 2, 
          ease: [0.22, 1, 0.36, 1]
        }}
        className="relative z-10 w-full max-w-[480px] px-8 pt-20 pb-24"
      >
        <BioHeader subtitle={aiContent?.subtitle || "Futuristic AI & Security Architect"} />

        <div className="flex flex-col gap-6 mt-16">
          {links.map((link, index) => (
            <LinkCard
              key={link.id}
              name={link.name}
              subtitle={link.subtitle}
              url={link.url}
              icon={link.icon}
              delay={0.8 + index * 0.15}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1.5 }}
        >
          <BioMetaGenerator onGenerate={(data) => setAiContent(data)} />
        </motion.div>

        <footer className="mt-32 text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ delay: 3, duration: 2 }}
            className="text-[10px] text-white font-bold tracking-[0.5em] uppercase"
          >
            © Shankar Kumar | Excellence 2024
          </motion.p>
        </footer>
      </motion.div>
      
      {/* Cinematic Vignette */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(0,0,0,0.4)_100%)] z-20" />
    </main>
  );
}