"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
      name: 'Android Hacking Elite', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('COURSE'))?.description || "Initialize Advanced Training",
      url: 'https://your-course-link.com', 
      icon: <Smartphone />, 
    },
    { 
      id: 'tg',
      name: 'Secure Telegram', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TELEGRAM'))?.description || "Neural Data Stream",
      url: 'https://t.me/YOUR_CHANNEL', 
      icon: <Send />, 
    },
    { 
      id: 'li',
      name: 'Global Network', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('LINKEDIN'))?.description || "Sync Professional Nodes",
      url: 'https://linkedin.com/in/YOUR_ID', 
      icon: <Linkedin />, 
    },
    { 
      id: 'wa',
      name: 'Direct Uplink', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('WHATSAPP'))?.description || "Priority Response Protocol",
      url: 'https://wa.me/91XXXXXXXXXX', 
      icon: <MessageCircle />, 
    },
    { 
      id: 'tw',
      name: 'Intelligence Feed', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TWITTER'))?.description || "Global Signal Monitoring",
      url: 'https://twitter.com/YOUR_ID', 
      icon: <Twitter />, 
    },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden flex justify-center bg-[#010103]">
      <CyberBackground />
      <Toaster />

      {/* Atmospheric Reveal Layers */}
      <AnimatePresence mode="wait">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ 
            duration: 2.5, 
            ease: [0.16, 1, 0.3, 1]
          }}
          className="relative z-10 w-full max-w-[500px] px-6 pt-24 pb-32"
        >
          <BioHeader subtitle={aiContent?.subtitle || "AI ARCHITECT & SECURITY ADVISOR"} />

          <div className="flex flex-col gap-8 mt-20">
            {links.map((link, index) => (
              <LinkCard
                key={link.id}
                name={link.name}
                subtitle={link.subtitle}
                url={link.url}
                icon={link.icon}
                delay={1 + index * 0.15}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 2 }}
          >
            <BioMetaGenerator onGenerate={(data) => setAiContent(data)} />
          </motion.div>

          <footer className="mt-40 text-center">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 3, duration: 2 }}
              className="text-[10px] text-white font-bold tracking-[0.8em] uppercase"
            >
              System Origin: Shankar Kumar | 2050
            </motion.p>
          </footer>
        </motion.div>
      </AnimatePresence>
      
      {/* Dynamic Depth FX */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_30%,transparent_0%,rgba(1,1,3,0.9)_100%)] z-20" />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-t from-[#010103] via-transparent to-transparent z-20 h-40 bottom-0" />
    </main>
  );
}
