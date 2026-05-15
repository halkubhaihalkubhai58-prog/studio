"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Calendar, Sparkles, ShoppingBag, MapPin } from 'lucide-react';
import { BioHeader } from '@/components/bio-header';
import { LinkCard } from '@/components/link-card';
import { AtmosphericBackground } from '@/components/atmospheric-background';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden flex justify-center bg-background">
      <Toaster />
      <AtmosphericBackground />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: [0.2, 0, 0.2, 1] }}
        className="relative z-10 w-full max-w-[480px] px-6 pt-24 pb-20 flex flex-col items-center"
      >
        <BioHeader 
          name="SERENITY SPA"
          subtitle="A HAVEN OF TRANQUILITY" 
        />

        <div className="flex flex-col gap-6 mt-16 w-full relative">
          <LinkCard
            name="BOOK AN APPOINTMENT"
            subtitle="SCHEDULE YOUR ESCAPE"
            url="#"
            icon={<Calendar />}
            delay={0.2}
          />
          <LinkCard
            name="FACIAL TREATMENTS"
            subtitle="REVITALIZE YOUR RADIANCE"
            url="#"
            icon={<Sparkles />}
            delay={0.4}
          />
          <LinkCard
            name="WELLNESS PACKAGES"
            subtitle="CURATED SESSIONS"
            url="#"
            icon={<Leaf />}
            delay={0.6}
          />
          <LinkCard
            name="SHOP SIGNATURE OILS"
            subtitle="LUXURY AT HOME"
            url="#"
            icon={<ShoppingBag />}
            delay={0.8}
          />
          <LinkCard
            name="OUR SANCTUARY"
            subtitle="FIND US IN LONDON"
            url="#"
            icon={<MapPin />}
            delay={1.0}
          />
        </div>

        <footer className="mt-24 text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 2 }}
            className="text-[10px] text-foreground tracking-[0.5em] uppercase font-light"
          >
            © Serenity Spa // Est. 2024
          </motion.p>
        </footer>
      </motion.div>
    </main>
  );
}
