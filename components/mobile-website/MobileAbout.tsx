"use client";

import { aboutPhoto } from "@/lib/photos";
import { useLanguage } from "../shared/LanguageProvider";
import { CloudFrame } from "../shared/PhotoFrame";
import { Reveal } from "../shared/Reveal";
import { Flower } from "../shared/Decor";

export function MobileAbout() {
  const { t } = useLanguage();

  return (
    <section id="about" aria-labelledby="m-about-title" className="glow-b relative overflow-hidden py-12">
      <div className="mx-auto max-w-2xl px-4">
        <Reveal>
          <p className="text-sm font-semibold text-terracotta-deep">{t.about.eyebrow}</p>
          <h2 id="m-about-title" className="mt-1.5 text-[1.6rem] leading-tight font-extrabold sm:text-3xl">
            {t.about.title}
          </h2>
        </Reveal>

        <Reveal className="mt-6">
          <CloudFrame
            photo={aboutPhoto}
            alt={t.about.photoAlt}
            pendingLabel={t.about.photoPending}
            sizes="(min-width: 640px) 190px, 48vw"
            mirrored
            compact
            className="mx-auto w-[86%] max-w-[20rem]"
          />
        </Reveal>

        <Reveal className="mt-8 space-y-3 text-base leading-relaxed text-cocoa-soft">
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <p className="shape-cloud mt-5 flex items-center gap-3 px-5 py-3.5 font-display text-base font-bold border border-line-soft bg-surface shadow-soft">
          <Flower className="size-6 shrink-0" color="#A8C69F" />
          {t.about.nameMeaning}
        </p>
      </div>
    </section>
  );
}
