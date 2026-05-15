
"use client";

import React, { useState } from 'react';
import { Send, Instagram, Youtube, MessageCircle, Disc } from 'lucide-react';
import { CyberBackground } from '@/components/cyber-background';
import { CinematicLoader } from '@/components/cinematic-loader';
import { BioHeader } from '@/components/bio-header';
import { LinkCard } from '@/components/link-card';
import { BioMetaGenerator } from '@/components/bio-meta-generator';
import type { GenerateBioDescriptionsOutput } from '@/ai/flows/generate-bio-descriptions';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  const [aiContent, setAiContent] = useState<GenerateBioDescriptionsOutput | null>(null);

  const links = [
    { 
      id: 'tg',
      name: 'Telegram Channel', 
      url: 'https://t.me/shankarcreates', 
      icon: <Send size={24} />, 
      color: 'hsl(var(--primary))' 
    },
    { 
      id: 'ig',
      name: 'Instagram', 
      url: 'https://instagram.com/shankar.creates.in', 
      icon: <Instagram size={24} />, 
      color: 'hsl(var(--secondary))' 
    },
    { 
      id: 'yt',
      name: 'YouTube', 
      url: 'https://youtube.com/@shankarcreates', 
      icon: <Youtube size={24} />, 
      color: '#FF0000' 
    },
    { 
      id: 'whatsapp',
      name: 'Whatsapp', 
      url: 'https://wa.me/shankarcreates', 
      icon: <MessageCircle size={24} />, 
      color: '#25D366' 
    },
    { 
      id: 'discord',
      name: 'Discord', 
      url: 'https://discord.gg/shankarcreates', 
      icon: <Disc size={24} />, 
      color: '#5865F2' 
    },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      <CinematicLoader />
      <CyberBackground />
      <Toaster />

      <div className="relative z-10 max-w-lg mx-auto px-6 pt-4 pb-20">
        <BioHeader subtitle={aiContent?.subtitle || "Explore My Links"} />

        <div className="flex flex-col gap-4 mt-6">
          {links.map((link, index) => (
            <LinkCard
              key={link.id}
              name={link.name}
              url={link.url}
              icon={link.icon}
              delay={0.8 + index * 0.1}
            />
          ))}
        </div>

        <BioMetaGenerator onGenerate={(data) => setAiContent(data)} />

        <footer className="mt-16 text-center text-white/20 font-mono text-[10px] tracking-[0.4em] uppercase">
          <p>© MMXXV HEX.PULSE TERMINAL</p>
          <p className="mt-2 text-[8px]">HACKER-TIER INTERFACE ACTIVE</p>
        </footer>
      </div>
    </main>
  );
}
