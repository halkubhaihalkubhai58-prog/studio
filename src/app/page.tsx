
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, Video, ChevronDown, User } from 'lucide-react';
import { BioHeader } from '@/components/bio-header';
import { LinkCard } from '@/components/link-card';
import { Toaster } from '@/components/ui/toaster';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Home() {
  const profileImg = "https://picsum.photos/seed/shankar/800/1200";

  const links = [
    { 
      id: 'sound',
      name: 'My 1500+ Sound Effects', 
      url: '#', 
      icon: <Volume2 />, 
    },
    { 
      id: 'video',
      name: 'Video Editing Pack', 
      url: '#', 
      icon: <Video />, 
    },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden flex justify-center bg-black font-sans">
      <Toaster />

      {/* Blurred Portrait Background */}
      <div className="fixed inset-0 z-0">
        <Image 
          src={profileImg} 
          alt="Background" 
          fill 
          className="object-cover blur-[80px] opacity-40 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black" />
        {/* Red Glow behind profile */}
        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-red-600/30 blur-[100px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[450px] px-6 pt-20 pb-20 flex flex-col items-center"
      >
        {/* Profile User Icon Button (Top Right-ish) */}
        <div className="absolute top-10 right-4">
          <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <User className="text-white w-5 h-5" />
          </button>
        </div>

        <BioHeader 
          name="Drk Talks"
          subtitle="Sharing the Secrets!" 
          profileImg={profileImg}
        />

        {/* Highlighted Action Button */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 w-full px-4"
        >
          <Button 
            className="w-full h-14 rounded-full bg-black text-white border border-white/10 font-semibold text-sm shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)] transition-all hover:bg-black/90"
          >
            Book a session with me
          </Button>
        </motion.div>

        {/* Links Section */}
        <div className="flex flex-col gap-4 mt-8 w-full">
          {links.map((link, index) => (
            <LinkCard
              key={link.id}
              name={link.name}
              url={link.url}
              icon={link.icon}
              delay={0.4 + index * 0.1}
            />
          ))}
        </div>

        <footer className="mt-auto pt-20 text-center opacity-40">
          <p className="text-[10px] text-white tracking-[0.3em] uppercase">
            © Shankar Kumar
          </p>
        </footer>
      </motion.div>
    </main>
  );
}
