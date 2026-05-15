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
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('COURSE'))?.description || "Buy Now",
      url: 'https://your-course-link.com', 
      icon: <Smartphone />, 
    },
    { 
      id: 'tg',
      name: 'Telegram Channel', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TELEGRAM'))?.description || "Join for free tips",
      url: 'https://t.me/shankarcreates', 
      icon: <Send />, 
    },
    { 
      id: 'li',
      name: 'LinkedIn', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('LINKEDIN'))?.description || "Connect professionally",
      url: 'https://linkedin.com/in/shankar', 
      icon: <Linkedin />, 
    },
    { 
      id: 'wa',
      name: 'WhatsApp Channel', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('WHATSAPP'))?.description || "Updates & support",
      url: 'https://wa.me/91', 
      icon: <MessageCircle />, 
    },
    { 
      id: 'tw',
      name: 'Twitter Feed', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TWITTER'))?.description || "Global signal monitoring",
      url: 'https://twitter.com/shankar', 
      icon: <Twitter />, 
    },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden flex justify-center bg-black">
      <CyberBackground />
      <Toaster />

      {/* Cinematic Content Reveal */}
      <AnimatePresence mode="wait">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, filter: "blur(40px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ 
            duration: 3, 
            ease: [0.16, 1, 0.3, 1]
          }}
          className="relative z-10 w-full max-w-[480px] px-6 pt-28 pb-32"
        >
          <BioHeader subtitle={aiContent?.subtitle || "Explore Our Links"} />

          <div className="flex flex-col gap-10 mt-24">
            {links.map((link, index) => (
              <LinkCard
                key={link.id}
                name={link.name}
                subtitle={link.subtitle}
                url={link.url}
                icon={link.icon}
                delay={1.5 + index * 0.2}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 2.5 }}
          >
            <BioMetaGenerator onGenerate={(data) => setAiContent(data)} />
          </motion.div>

          <footer className="mt-48 text-center pb-20">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.25 }}
              transition={{ delay: 4, duration: 3 }}
              className="text-[10px] text-white font-medium tracking-[0.8em] uppercase"
            >
              © Shankar Kumar | Digital Portfolio
            </motion.p>
          </footer>
        </motion.div>
      </AnimatePresence>
      
      {/* Cinematic Depth Overlays */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_30%,transparent_0%,rgba(0,0,0,0.95)_100%)] z-20" />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent z-20 h-60 bottom-0" />
    </main>
  );
}
