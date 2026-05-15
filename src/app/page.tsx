"use client";

import React, { useState } from 'react';
import { Smartphone, Send, Linkedin, Globe, MessageCircle } from 'lucide-react';
import { BioHeader } from '@/components/bio-header';
import { LinkCard } from '@/components/link-card';
import { BioMetaGenerator } from '@/components/bio-meta-generator';
import type { GenerateBioDescriptionsOutput } from '@/ai/flows/generate-bio-descriptions';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  const [aiContent, setAiContent] = useState<GenerateBioDescriptionsOutput | null>(null);

  const links = [
    { 
      id: 'course',
      name: 'Android Hacking Full Course', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('COURSE'))?.description || "Buy Now",
      url: 'https://your-course-link.com', 
      icon: <Smartphone size={24} />, 
    },
    { 
      id: 'tg',
      name: 'Telegram Channel', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('TELEGRAM'))?.description || "Join for free tips",
      url: 'https://t.me/YOUR_CHANNEL', 
      icon: <Send size={24} />, 
    },
    { 
      id: 'li',
      name: 'LinkedIn', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('LINKEDIN'))?.description || "Connect professionally",
      url: 'https://linkedin.com/in/YOUR_ID', 
      icon: <Linkedin size={24} />, 
    },
    { 
      id: 'web',
      name: 'Website', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('WEBSITE'))?.description || "yourwebsite.com",
      url: 'https://yourwebsite.com', 
      icon: <Globe size={24} />, 
    },
    { 
      id: 'wa',
      name: 'WhatsApp Channel', 
      subtitle: aiContent?.linkDescriptions.find(d => d.name.includes('WHATSAPP'))?.description || "Updates & support",
      url: 'https://wa.me/91XXXXXXXXXX', 
      icon: <MessageCircle size={24} />, 
    },
  ];

  return (
    <main className="min-h-screen relative bg-[#0a0a0a] hexagon-bg selection:bg-primary selection:text-black">
      <div className="fixed inset-0 top-glow pointer-events-none" />
      <Toaster />

      <div className="relative z-10 max-w-[480px] mx-auto px-6 pt-12 pb-20">
        <BioHeader subtitle={aiContent?.subtitle || "Explore Our Links"} />

        <div className="flex flex-col gap-4 mt-10">
          {links.map((link, index) => (
            <LinkCard
              key={link.id}
              name={link.name}
              subtitle={link.subtitle}
              url={link.url}
              icon={link.icon}
              delay={0.6 + index * 0.1}
            />
          ))}
        </div>

        <BioMetaGenerator onGenerate={(data) => setAiContent(data)} />

        <footer className="mt-20 text-center">
          <p className="text-[10px] text-white/20 font-semibold tracking-[0.3em] uppercase">
            © Shankar Kumar
          </p>
        </footer>
      </div>
    </main>
  );
}