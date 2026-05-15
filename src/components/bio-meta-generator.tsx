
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
        persona: "tech enthusiast, hacker aesthetic, minimal premium UI, creator of digital content",
        maxSubtitleLength: 40,
        maxDescriptionLength: 60,
        links: [
          { name: "TELEGRAM CHANNEL", url: "https://t.me/shankarcreates" },
          { name: "INSTAGRAM", url: "https://instagram.com/shankar.creates.in" },
          { name: "YOUTUBE", url: "https://youtube.com/@shankarcreates" }
        ]
      });
      onGenerate(result);
      toast({
        title: "Bio Meta Optimized",
        description: "Your bio has been updated with AI-generated taglines.",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Couldn't reach the AI meta-generator. Try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 flex justify-center">
      <Button
        onClick={handleGenerate}
        disabled={loading}
        variant="ghost"
        className="text-[10px] uppercase tracking-[0.2em] text-white/30 hover:text-primary hover:bg-white/5 transition-all group border border-white/5 rounded-full px-6"
      >
        {loading ? (
          <Loader2 className="mr-2 h-3 w-3 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-3 w-3 group-hover:text-primary" />
        )}
        {loading ? "Optimizing..." : "Smart-Bio Meta Optimize"}
      </Button>
    </div>
  );
}
