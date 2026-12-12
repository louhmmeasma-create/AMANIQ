import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AmaniqLogo } from "./AmaniqLogo";

/** Remplace ici par les vrais liens de vos comptes. */
const socials = [
  {
    lead: "landing.contact.instagram",
    name: "Instagram",
    href: "https://www.instagram.com/amaniq.safety",
    icon: Instagram,
  },
  {
    lead: "landing.contact.whatsapp",
    name: "WhatsApp",
    href: "https://wa.me/212609884563",
    icon: MessageCircle,
  },
  {
    lead: "landing.contact.linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/amaniq-hse",
    icon: Linkedin,
  },
  {
    lead: "landing.contact.facebook",
    name: "Facebook",
    href: "https://www.facebook.com/amaniq.prevention",
    icon: Facebook,
  },
];

export function ContactSection() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="border-t border-border pt-16 pb-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
        <AmaniqLogo className="size-16" />
        <h2 className="mt-6 font-display text-2xl font-semibold">{t("landing.contact.heading")}</h2>
      </div>
      <div className="ticker">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="ticker-group" aria-hidden={copy === 1 || undefined}>
              {[...socials, ...socials].map((s, i) => (
                <li key={i}>
                  <span className="text-muted-foreground">{t(s.lead)}</span>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="ticker-link"
                    tabIndex={copy === 0 && i < socials.length ? 0 : -1}
                  >
                    <s.icon className="size-4" />
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-border px-6 pt-6 text-xs text-muted-foreground">
        <span className="font-display font-semibold text-foreground">AMANIQ</span>
        <span>{t("landing.footerNote")}</span>
      </footer>
    </section>
  );
}
