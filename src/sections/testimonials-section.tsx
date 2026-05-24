"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const testimonial = testimonials[current];

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/5 via-transparent to-brand-blue/5" />

      <div className="container-custom relative">
        <Reveal>
          <SectionHeading
            label="Témoignages"
            title="Avis Clients"
            description="Ce que disent mes clients en Tunisie et au-delà."
            align="center"
          />
        </Reveal>

        <Reveal>
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-purple/30 via-brand-blue/20 to-brand-pink/30 blur-xl opacity-50" />

            <div className="glass-card relative overflow-hidden p-8 md:p-12">
              <Quote className="absolute right-8 top-8 h-16 w-16 text-brand-purple/10" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <div className="mb-6 flex justify-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-brand-purple text-brand-purple"
                      />
                    ))}
                  </div>

                  <p className="mb-8 text-lg leading-relaxed md:text-xl">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>

                  <div className="flex flex-col items-center gap-1">
                    <div className="font-semibold text-lg">{testimonial.name}</div>
                    <div className="text-muted-foreground text-sm">
                      {testimonial.role}
                      {testimonial.company && (
                        <>
                          {" "}
                          · {testimonial.company}
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setCurrent(
                      (prev) =>
                        (prev - 1 + testimonials.length) % testimonials.length
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-colors hover:bg-white/10"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrent(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === current
                          ? "w-8 bg-brand-purple"
                          : "w-2 bg-white/20"
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setCurrent((prev) => (prev + 1) % testimonials.length)
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 transition-colors hover:bg-white/10"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
