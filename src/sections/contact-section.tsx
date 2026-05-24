"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GradientButton } from "@/components/ui/gradient-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { submitContactMessage } from "@/app/actions/messages";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

function FloatingInput({
  id,
  label,
  error,
  ...props
}: React.ComponentProps<typeof Input> & {
  label: string;
  error?: string;
}) {
  return (
    <div className="floating-label-group">
      <Input
        id={id}
        placeholder=" "
        className={cn(
          "peer h-14 rounded-xl border-white/10 bg-white/5 px-4 pt-5 text-white placeholder-transparent",
          "focus:border-brand-purple/50 focus:ring-brand-purple/20",
          error && "border-red-500/50"
        )}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-4 text-muted-foreground transition-all duration-200 peer-focus:-translate-y-3 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-3 peer-[:not(:placeholder-shown)]:scale-90"
      >
        {label}
      </label>
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}

export function ContactSection() {
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSending(true);
    try {
      await submitContactMessage(data);
      toast.success("Message envoyé ! Je vous répondrai bientôt.");
      reset();
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer le message. Réessayez plus tard."
      );
    } finally {
      setSending(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: siteConfig.email },
    { icon: Phone, label: "Phone", value: siteConfig.phone },
    { icon: MapPin, label: "Location", value: siteConfig.location },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            label="Contact"
            title="Let's Create Together"
            description="Have a project in mind? I'd love to hear about it. Drop me a message and let's bring your vision to life."
            align="center"
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="space-y-6">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 4 }}
                  className="glass-card flex items-center gap-4 p-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-purple/20 text-brand-purple">
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="text-muted-foreground text-sm">{label}</div>
                    <div className="font-medium">{value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass-card space-y-5 p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <FloatingInput
                  id="name"
                  label="Your Name"
                  error={errors.name?.message}
                  {...register("name")}
                />
                <FloatingInput
                  id="email"
                  label="Email Address"
                  type="email"
                  error={errors.email?.message}
                  {...register("email")}
                />
              </div>

              <FloatingInput
                id="subject"
                label="Subject"
                error={errors.subject?.message}
                {...register("subject")}
              />

              <div className="floating-label-group">
                <Textarea
                  id="message"
                  placeholder=" "
                  rows={5}
                  className={cn(
                    "peer rounded-xl border-white/10 bg-white/5 px-4 pt-6 text-white placeholder-transparent resize-none",
                    "focus:border-brand-purple/50 focus:ring-brand-purple/20",
                    errors.message && "border-red-500/50"
                  )}
                  {...register("message")}
                />
                <label
                  htmlFor="message"
                  className="pointer-events-none absolute left-4 top-4 text-muted-foreground transition-all duration-200 peer-focus:-translate-y-2 peer-focus:scale-90 peer-[:not(:placeholder-shown)]:-translate-y-2 peer-[:not(:placeholder-shown)]:scale-90"
                >
                  Your Message
                </label>
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <GradientButton
                type="submit"
                disabled={sending}
                className="w-full sm:w-auto"
              >
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </GradientButton>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
