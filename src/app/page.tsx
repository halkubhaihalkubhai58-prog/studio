"use client";

import React, { useState } from 'react';
import { Smartphone, Send, Linkedin, MessageCircle, Twitter } from 'lucide-react';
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
    <main className="min-h-screen relative bg-[#050505] selection:bg-primary selection:text-black overflow-hidden">
      {/* Background Layers */}
      <div className="fixed inset-0 cyber-grid opacity-30 pointer-events-none" />
      <div className="fixed inset-0 top-glow pointer-events-none" />
      <div className="fixed inset-0 scanline pointer-events-none" />
      
      <Toaster />

      <div className="relative z-10 max-w-[480px] mx-auto px-6 pt-12 pb-20">
        <BioHeader subtitle={aiContent?.subtitle || "Digital Security Specialist & Mentor"} />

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
            © Shankar Kumar | Established 2024
          </p>
        </footer>
      </div>
    </main>
  );
}