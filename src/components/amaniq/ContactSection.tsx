import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { AmaniqLogo } from "./AmaniqLogo";

/** Remplace ici par les vrais liens de vos comptes. */
const socials = [
  { lead: "Suivez-nous sur", name: "Instagram", href: "https://www.instagram.com/amaniq.safety", icon: Instagram },
  { lead: "Écrivez-nous sur", name: "WhatsApp", href: "https://wa.me/212609884563", icon: MessageCircle },
  { lead: "Retrouvez l’équipe sur", name: "LinkedIn", href: "https://www.linkedin.com/company/amaniq-hse", icon: Linkedin },
  { lead: "Et aussi sur", name: "Facebook", href: "https://www.facebook.com/amaniq.prevention", icon: Facebook },
];

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border pt-16 pb-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
        <AmaniqLogo className="size-16" />
        <h2 className="mt-6 font-display text-2xl font-semibold">Contactez-nous</h2>
      </div>
      <div className="ticker">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="ticker-group" aria-hidden={copy === 1 || undefined}>
              {[...socials, ...socials].map((s, i) => (
                <li key={i}>
                  <span className="text-muted-foreground">{s.lead}</span>
                  <a href={s.href} target="_blank" rel="noreferrer" className="ticker-link" tabIndex={copy === 0 && i < socials.length ? 0 : -1}>
                    <s.icon className="size-4" />{s.name}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border px-6 pt-6 text-xs text-muted-foreground">
        <span className="font-display font-semibold text-foreground">AMANIQ</span>
        <span>Prototype de démonstration, données fictives.</span>
      </footer>
    </section>
  );
}
