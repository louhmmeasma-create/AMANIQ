
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import dropAsset from "@/assets/water-drop-blue.jpg.asset.json";
import { AmaniqLogo } from "@/components/amaniq/AmaniqLogo";
import { VideoText } from "@/components/amaniq/VideoText";
import { ShimmerButton } from "@/components/amaniq/ShimmerButton";
import { SolutionShowcase } from "@/components/amaniq/SolutionShowcase";
import { ContactSection } from "@/components/amaniq/ContactSection";
import { LanguageSwitcher } from "@/components/amaniq/platform/LanguageSwitcher";
import { Reveal } from "@/components/amaniq/Reveal";
import { ProblemStory } from "@/components/amaniq/ProblemStory";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap",
      },
    ],
    meta: [
      { title: "AMANIQ — Prévention intelligente des risques industriels" },
      {
        name: "description",
        content:
          "AMANIQ : contrôle EPI, signalement des risques et pilotage HSE sur tablette de zone.",
      },
      {
        property: "og:title",
        content: "AMANIQ — Prévention intelligente des risques industriels",
      },
      {
        property: "og:description",
        content: "Contrôle EPI, signalement des risques et pilotage HSE avec AMANIQ.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const DEMO_HREF = "/kiosk";

function Landing() {
  const { i18n, t } = useTranslation();
  const isArabic = (i18n.language || "fr").startsWith("ar");

  useEffect(() => {
    document.title = t("landing.pageTitle");

    const description = t("landing.pageDescription");

    const metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );

    const ogTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]'
    );

    const ogDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]'
    );

    if (metaDescription) metaDescription.content = description;
    if (ogTitle) ogTitle.content = t("landing.pageTitle");
    if (ogDescription) ogDescription.content = description;
  }, [i18n.language, t]);

  return (
    <main className="amaniq-landing bg-background text-foreground">

      {/* HEADER */}
      <header className="absolute inset-x-0 top-0 z-20 mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 md:px-12">
        <a
          href="#accueil"
          aria-label={`${t("common.brand")}, ${t("nav.home")}`}
          className="flex items-center gap-2.5"
        >
          <AmaniqLogo className="size-10 shrink-0 md:size-12" />
          <span className="font-display text-lg font-bold md:text-xl">
            AMANIQ
          </span>
        </a>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <ShimmerButton
            href={DEMO_HREF}
            className="h-10 px-5 text-xs"
          >
            {t("landing.headerDemo")}
            <ArrowRight className="size-4" />
          </ShimmerButton>
        </div>
      </header>

      {/* HERO */}
      <section
        id="accueil"
        className="hero-water relative isolate flex min-h-screen items-center overflow-hidden"
      >
        <img
          src={dropAsset.url}
          alt=""
          fetchPriority="high"
          className="hero-bg"
        />

        <div
          aria-hidden="true"
          className="hero-shade absolute inset-0 -z-10"
        />

        <div className="mx-auto w-full max-w-7xl px-6 pt-24 md:px-12">

          {/* 
            ARABIC FIX:
            Keep the text block on the LEFT side of the screen,
            away from the large water drop.
            Arabic text remains RTL and right-aligned.
          */}

          <div
            dir={isArabic ? "rtl" : "ltr"}
            className={
              isArabic
                ? "mr-auto ml-0 w-full text-right md:max-w-[54%]"
                : "w-full"
            }
          >

            <p className="section-kicker hero-in">
              {t("landing.heroKicker")}
            </p>

            <div
              className="hero-in mt-6"
              style={{ animationDelay: "120ms" }}
            >
              <VideoText text="AMANIQ" />
            </div>

            <p
              className="hero-in mt-2 max-w-2xl font-display text-xl font-semibold leading-snug md:text-3xl"
              style={{ animationDelay: "240ms" }}
            >
              {t("landing.heroTitle")} {t("landing.heroSub")}
            </p>

            <p
              className="hero-in mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground"
              style={{ animationDelay: "320ms" }}
            >
              {t("landing.heroDesc")}
            </p>

            <div
              className="hero-in mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: "420ms" }}
            >
              <ShimmerButton
                href={DEMO_HREF}
                className="h-12 px-7 text-sm"
              >
                {t("landing.headerDemo")}
                <ArrowRight className="size-4" />
              </ShimmerButton>

              <a
                href="#contact"
                className="ghost-button h-12 px-7 text-sm"
              >
                {t("landing.contactBtn")}
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <SolutionShowcase />

      {/* PROBLEM */}
      <ProblemStory />

      {/* PREVENTION STEPS */}
      <section className="px-6 py-16 md:px-12">
        <Reveal className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1.3fr]">

          <h2 className="font-display text-3xl font-semibold">
            {t("landing.preventionHeading")}
          </h2>

          <ol className="grid gap-6 sm:grid-cols-3">
            {[t("landing.step1"), t("landing.step2"), t("landing.step3")].map(
              (step, i) => (
                <li key={step} className="step-item">
                  <span className="text-xs font-semibold text-primary">
                    0{i + 1}
                  </span>

                  <p className="mt-4 text-base font-medium">
                    {step}
                  </p>
                </li>
              )
            )}
          </ol>

        </Reveal>
      </section>

      {/* CONTACT */}
      <ContactSection />

    </main>
  );
}
