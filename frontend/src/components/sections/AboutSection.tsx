"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useLocale } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, RevealStagger, revealItem } from "@/components/Reveal";

export function AboutSection() {
  const { locale, t } = useLocale();

  return (
    <section id="about" className="border-t border-border/10 py-28">
      <div className="mx-auto max-w-content px-5 md:px-8">
        <SectionHeading index="04" label={t.about.label} title={t.about.title} />

        <div className="mt-16 grid gap-14 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <Reveal className="flex flex-col gap-8">
            <div className="flex max-w-xl flex-col gap-4 text-lg leading-relaxed text-ink/90">
              {profile.bio[locale].split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{t.about.education}</p>
              <div className="flex flex-col gap-4">
                {profile.education.map((item) => (
                  <div key={item.degree.en} className="border-l border-border/15 pl-4">
                    <p className="text-sm font-medium text-ink">{item.degree[locale]}</p>
                    <p className="mt-0.5 text-sm text-muted">
                      {item.school} <span className="text-border">·</span> {item.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{t.about.languages}</p>
            <RevealStagger className="flex flex-col" stagger={0.08}>
              {profile.languages.map((lang) => (
                <motion.div
                  key={lang.name.en}
                  variants={revealItem}
                  className="flex items-center justify-between gap-4 border-t border-border/10 py-4 first:border-t-0"
                >
                  <span className="text-sm font-medium text-ink">{lang.name[locale]}</span>
                  <span className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-accent">
                    {lang.level[locale]}
                  </span>
                </motion.div>
              ))}
            </RevealStagger>

            <div className="mt-4 flex flex-col gap-1 border-t border-border/10 pt-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{t.about.basedIn}</p>
              <p className="text-sm text-ink">{profile.location[locale]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
