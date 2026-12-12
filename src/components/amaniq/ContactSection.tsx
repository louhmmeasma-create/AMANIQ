import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { BendingMarquee } from "./BendingMarquee";
import { Reveal } from "./Reveal";

const socials = [
  { label: "LinkedIn", handle: "linkedin.com/company/amaniq-hse", href: "https://www.linkedin.com/company/amaniq-hse", icon: Linkedin },
  { label: "Facebook", handle: "AMANIQ Prévention", href: "https://www.facebook.com/amaniq.prevention", icon: Facebook },
  { label: "Instagram", handle: "@amaniq.safety", href: "https://www.instagram.com/amaniq.safety", icon: Instagram },
  { label: "WhatsApp", handle: "06 09 88 45 63", href: "https://wa.me/212609884563", icon: MessageCircle },
];

export function ContactSection() {
  return (
    <section id="contact" className="overflow-hidden py-20">
      <BendingMarquee text="CONTACTEZ AMANIQ" />
      <div className="mx-auto mt-6 grid max-w-6xl gap-4 px-6 sm:grid-cols-2 md:px-12 lg:grid-cols-4">
        {socials.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <a href={s.href} target="_blank" rel="noreferrer" className="social-card">
              <span className="social-icon"><s.icon className="size-6" /></span>
              <span className="min-w-0"><span className="block font-display font-semibold">{s.label}</span><span className="block truncate text-xs text-muted-foreground">{s.handle}</span></span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
