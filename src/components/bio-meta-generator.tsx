
"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateBioDescriptions, type GenerateBioDescriptionsOutput } from '@/ai/flows/generate-bio-descriptions';
import { useToast } from '@/hooks/use-toast';

export function BioMetaGenerator({ onGenerate }: { onGenerate: (data: GenerateBioDescriptionsOutput) => void }) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateBioDescriptions({
        persona: "Android hacking expert, cybersecurity mentor, tech influencer, dark cyberpunk aesthetic",
        maxSubtitleLength: 40,
        maxDescriptionLength: 50,
        links: [
          { name: "TIKTOK ID", url: "https://www.tiktok.com/@shankarrs57?_r=1&_t=ZS-96OL1scfgPv" },
          { name: "TELEGRAM MASSAGE", url: "https://t.me/Davil_8808" },
          { name: "FACEBOOK", url: "https://www.facebook.com/share/19ujmcuSFq/" },
          { name: "GMAIL", url: "mailto:sk3255943@gmail.com" },
          { name: "WHATSAPP", url: "https://wa.me/918810723992" }
        ]
      });
      onGenerate(result);
      toast({
        title: "Interface Optimized",
        description: "AI has recalibrated your bio meta-data.",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Sync Failed",
        description: "Unable to establish neural link with the AI generator.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 flex justify-center">
      <Button
        onClick={handleGenerate}
        disabled={loading}
        variant="ghost"
        className="text-[10px] uppercase tracking-[0.2em] text-white/20 hover:text-primary hover:bg-transparent transition-all group border-none"
      >
        {loading ? (
          <Loader2 className="mr-2 h-3 w-3 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-3 w-3 group-hover:animate-pulse text-primary/40 group-hover:text-primary" />
        )}
        {loading ? "Recalibrating..." : "AI Meta Sync"}
      </Button>
    </div>
  );
}
