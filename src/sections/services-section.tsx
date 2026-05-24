"use client";

import {
  Palette,
  Film,
  Sparkles,
  Layers,
  Share2,
  Layout,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { scaleIn, staggerContainer } from "@/animations/variants";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Palette,
  Film,
  Sparkles,
  Layers,
  Share2,
  Layout,
};

export function ServicesSection() {
  return (
    <section id="services" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-purple/5 to-transparent" />

      <div className="container-custom relative">
        <Reveal>
          <SectionHeading
            label="Services"
            title="What I Do Best"
            description="End-to-end creative solutions tailored to elevate your brand and captivate your audience."
            align="center"
          />
        </Reveal>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Sparkles;

            return (
              <motion.div
                key={service.id}
                variants={scaleIn}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <div
                  className={cn(
                    "glass-card relative h-full overflow-hidden p-8 transition-all duration-500",
                    "hover:border-brand-purple/30 hover:shadow-xl hover:shadow-brand-purple/10"
                  )}
                >
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-purple/10 blur-2xl transition-all duration-500 group-hover:bg-brand-purple/20" />

                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple/20 to-brand-blue/20 text-brand-purple transition-transform duration-300 group-hover:scale-110">
                    <Icon size={28} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
