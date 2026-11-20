"use client";

import { aboutPhoto } from "@/lib/photos";
import { useLanguage } from "../shared/LanguageProvider";
import { CloudFrame } from "../shared/PhotoFrame";
import { Reveal } from "../shared/Reveal";
import { Cloud, Flower } from "../shared/Decor";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="glow-b relative overflow-hidden py-16 min-[1400px]:py-20">
      <Cloud className="absolute top-8 right-[2%] w-20 animate-sway [animation-delay:-3s]" />

      <div className="mx-auto grid max-w-6xl grid-cols-[0.85fr_1.15fr] items-center gap-14 px-6 xl:px-8">
        <Reveal className="mx-auto w-full">
          <CloudFrame
            photo={aboutPhoto}
            alt={t.about.photoAlt}
            pendingLabel={t.about.photoPending}
            sizes="(min-width: 1280px) 240px, 18vw"
            mirrored
            className="mx-auto w-[min(100%,26rem,calc((100svh-var(--header-h)-7rem)*1.16))]"
          />
        </Reveal>

        <Reveal delay={120}>
          <p className="text-sm font-semibold text-terracotta-deep">{t.about.eyebrow}</p>
          <h2 id="about-title" className="mt-2 text-3xl leading-tight font-extrabold xl:text-[2.1rem]">
            {t.about.title}
          </h2>
          <div className="mt-5 space-y-3.5 text-[1.05rem] leading-relaxed text-cocoa-soft">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="shape-cloud mt-6 inline-flex items-center gap-3 px-6 py-3.5 font-display text-lg font-bold border border-line-soft bg-surface shadow-soft">
            <Flower className="size-6 shrink-0" color="#A8C69F" />
            {t.about.nameMeaning}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
