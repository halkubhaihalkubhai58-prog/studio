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
      name: 'Android Hacking Full Course', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('COURSE'))?.description || "Master the Protocol",
      url: 'https://your-course-link.com', 
      icon: <Smartphone />, 
    },
    { 
      id: 'tg',
      name: 'Telegram Network', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TELEGRAM'))?.description || "Encrypted Signal Flow",
      url: 'https://t.me/shankarcreates', 
      icon: <Send />, 
    },
    { 
      id: 'li',
      name: 'LinkedIn Executive', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('LINKEDIN'))?.description || "Strategic Connectivity",
      url: 'https://linkedin.com/in/shankar', 
      icon: <Linkedin />, 
    },
    { 
      id: 'wa',
      name: 'WhatsApp Direct', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('WHATSAPP'))?.description || "Real-time Support Hub",
      url: 'https://wa.me/91', 
      icon: <MessageCircle />, 
    },
    { 
      id: 'tw',
      name: 'Twitter Global', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TWITTER'))?.description || "Intelligence Monitoring",
      url: 'https://twitter.com/shankar', 
      icon: <Twitter />, 
    },
  ];

  return (
    <main className="min-h-screen relative overflow-x-hidden flex justify-center bg-black">
      <CyberBackground />
      <Toaster />

      {/* Cinematic Reveal Sequence */}
      <AnimatePresence mode="wait">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05, filter: "blur(60px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ 
            duration: 4, 
            ease: [0.16, 1, 0.3, 1]
          }}
          className="relative z-10 w-full max-w-[520px] px-8 pt-32 pb-40"
        >
          <BioHeader subtitle={aiContent?.subtitle || "ADVANCED DIGITAL ARCHITECTURE"} />

          <div className="flex flex-col gap-14 mt-32">
            {links.map((link, index) => (
              <LinkCard
                key={link.id}
                name={link.name}
                subtitle={link.subtitle}
                url={link.url}
                icon={link.icon}
                delay={2 + index * 0.25}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4, duration: 4 }}
          >
            <BioMetaGenerator onGenerate={(data) => setAiContent(data)} />
          </motion.div>

          <footer className="mt-64 text-center pb-32">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              transition={{ delay: 5, duration: 4 }}
              className="text-[11px] text-white font-medium tracking-[1em] uppercase"
            >
              © SHANKAR KUMAR | LIMITLESS INTERFACE
            </motion.p>
          </footer>
        </motion.div>
      </AnimatePresence>
      
      {/* Volumetric Depth Gradient */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(0,0,0,0.95)_100%)] z-20" />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent z-20 h-[50vh] bottom-0" />
    </main>
  );
}
