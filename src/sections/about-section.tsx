"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skills, stats } from "@/data/skills";
import { siteConfig } from "@/data/site";
import { fadeInUp, staggerContainer } from "@/animations/variants";

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <motion.div variants={fadeInUp} className="space-y-2">
      <motion.div className="flex justify-between text-sm">
        <span>{name}</span>
        <span className="text-brand-purple">{level}%</span>
      </motion.div>
      <div className="h-2 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-blue"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <motion.div
        className="container-custom mx-auto flex max-w-4xl flex-col items-center text-center"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <Reveal className="w-full">
          <SectionHeading
            label="About Me"
            title="Crafting Visual Stories"
            description="Multidisciplinary creative designer with 4+ years of experience transforming brands through bold visuals and immersive experiences."
            align="center"
          />
        </Reveal>

        <Reveal>
          <motion.div variants={fadeInUp} className="flex flex-col items-center">
            <motion.div
              variants={fadeInUp}
              className="relative mb-8"
            >
              <div className="absolute inset-0 scale-110 rounded-full bg-gradient-to-br from-brand-purple/40 via-brand-blue/30 to-brand-pink/40 blur-2xl" />
              <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-white/10 p-1 shadow-2xl shadow-brand-purple/20 sm:h-64 sm:w-64 md:h-72 md:w-72">
                <motion.div
                  className="relative h-full w-full overflow-hidden rounded-full"
                >
                  <Image
                    src={siteConfig.avatar}
                    alt={`${siteConfig.name} — portrait`}
                    fill
                    className="object-cover object-center"
                    sizes="288px"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>

            <motion.h3
              variants={fadeInUp}
              className="font-heading text-2xl font-bold tracking-tight sm:text-3xl"
            >
              {siteConfig.name}
            </motion.h3>
            <motion.p
              variants={fadeInUp}
              className="gradient-text mt-2 text-sm font-medium uppercase tracking-[0.2em] sm:text-base"
            >
              {siteConfig.title}
            </motion.p>

            <motion.blockquote
              variants={fadeInUp}
              className="mt-8 max-w-md border-t border-white/10 pt-8"
            >
              <p className="text-muted-foreground text-xs font-medium uppercase leading-relaxed tracking-[0.15em] sm:text-sm">
                {siteConfig.quote.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </motion.blockquote>
          </motion.div>
        </Reveal>

        <Reveal className="mt-12 w-full">
          <motion.div variants={fadeInUp} className="glass-card space-y-6 p-8 text-left">
            <p className="text-muted-foreground leading-relaxed">
              From luxury brand identities to cinematic motion reels, I blend
              artistry with strategy to create work that resonates. Every
              project is an opportunity to push creative boundaries and
              deliver experiences that captivate audiences.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Based in {siteConfig.location}, I collaborate with agencies,
              startups, and global brands to bring visionary ideas to life
              across digital and physical touchpoints.
            </p>
          </motion.div>
        </Reveal>

        <Reveal className="mt-8 w-full">
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="glass-card p-4 text-center"
              >
                <div className="gradient-text text-2xl font-bold md:text-3xl">
                  {stat.value}
                </div>
                <div className="text-muted-foreground mt-1 text-xs">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        <Reveal className="mt-8 w-full max-w-2xl">
          <motion.div variants={staggerContainer} className="space-y-5 text-left">
            {skills.map((skill) => (
              <SkillBar key={skill.name} {...skill} />
            ))}
          </motion.div>
        </Reveal>
      </motion.div>
    </section>
  );
}
