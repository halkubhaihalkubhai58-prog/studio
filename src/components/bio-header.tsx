
"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface BioHeaderProps {
  name?: string;
  subtitle?: string;
  profileImg?: string;
}

export function BioHeader({ 
  name = "Drk Talks", 
  subtitle = "Sharing the Secrets!",
  profileImg = "https://picsum.photos/seed/shankar/400/400"
}: BioHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-4">
      {/* Red Bordered Profile Frame */}
      <div className="relative">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-24 h-24 rounded-full border-[3px] border-red-600 overflow-hidden shadow-2xl"
        >
          <Image
            src={profileImg}
            alt={name}
            width={96}
            height={96}
            className="object-cover w-full h-full"
            data-ai-hint="portrait man"
          />
        </motion.div>
      </div>

      <div className="space-y-1">
        <h1 className="text-xl font-bold text-white tracking-tight">
          {name}
        </h1>
        <p className="text-sm text-white/70 font-medium">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
