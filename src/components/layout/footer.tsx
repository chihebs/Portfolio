import Link from "next/link";
import { siteConfig } from "@/data/site";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/social-icons";

const socialIcons = [
  { href: siteConfig.social.facebook, icon: FacebookIcon, label: "Facebook" },
  { href: siteConfig.social.instagram, icon: InstagramIcon, label: "Instagram" },
  { href: siteConfig.social.linkedin, icon: LinkedInIcon, label: "LinkedIn" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-bg-secondary/50">
      <div className="container-custom section-padding">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <Link href="/" className="font-heading text-2xl font-bold">
              {siteConfig.name}
              <span className="gradient-text">.</span>
            </Link>
            <p className="text-muted-foreground mt-2 text-sm">
              Crafting cinematic digital experiences.
            </p>
          </div>

          <div className="flex gap-3">
            {socialIcons.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-muted-foreground transition-all duration-300 hover:border-brand-purple/50 hover:text-white hover:shadow-lg hover:shadow-brand-purple/10"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-sm text-muted-foreground md:flex-row">
          <div className="text-center md:text-left">
            <p>
              © {year} {siteConfig.name}. All rights reserved.
            </p>
            <p className="mt-1 text-xs">
              Développé par{" "}
              <a
                href="https://corelinkerp.tn"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white transition-colors hover:text-brand-purple"
              >
                Corelik ERP©
              </a>
            </p>
          </div>
          <div className="flex gap-6">
            <Link href="/portfolio" className="hover:text-white transition-colors">
              Portfolio
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/login" className="hover:text-white transition-colors">
              Espace admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
