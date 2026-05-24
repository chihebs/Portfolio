"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { FloatingParticles } from "@/components/effects/floating-particles";
import { GradientButton } from "@/components/ui/gradient-button";
import { fadeInUp, staggerContainer } from "@/animations/variants";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24">
      <FloatingParticles count={50} />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-gradient-to-br from-brand-purple/20 via-brand-blue/10 to-transparent blur-3xl" />
      </div>

      <motion.div
        className="container-custom relative z-10 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-brand-purple" />
          <span className="text-muted-foreground">Available for freelance projects</span>
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="font-heading mb-6 text-[clamp(3rem,12vw,8rem)] font-bold leading-[0.95] tracking-tighter"
        >
          <span className="block">Creative</span>
          <span className="gradient-text block">Visual</span>
          <span className="block">Designer</span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="text-muted-foreground mx-auto mb-10 max-w-2xl text-lg md:text-xl"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <GradientButton href="/portfolio">View My Work</GradientButton>
          <GradientButton href="/contact" variant="outline">
            Let&apos;s Talk
          </GradientButton>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          className="mt-20 flex justify-center"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-white"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown size={20} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
