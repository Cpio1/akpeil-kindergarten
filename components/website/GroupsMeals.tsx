"use client";

import { groupCount, siteConfig } from "@/lib/site-config";
import { useLanguage } from "../shared/LanguageProvider";
import { Reveal } from "../shared/Reveal";
import { LanguageIcon, UsersIcon } from "../shared/Icons";
import { mealIcons } from "../shared/meals";
import { Flower, Star, Sun } from "../shared/Decor";
import { groupAccentColors } from "../shared/groups";

export function GroupsMeals() {
  const { t } = useLanguage();
  const { mealsPerDay } = siteConfig.stats;

  return (
    <section id="groups" aria-labelledby="groups-title" className="glow-c relative overflow-hidden py-16 min-[1400px]:py-20">
      <Star className="absolute top-14 left-[3%] size-6 animate-twinkle" color="#F47C60" />
      <Flower className="absolute right-[2.5%] bottom-10 size-10 animate-spin-slow" />

      <div className="mx-auto max-w-6xl px-6 xl:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-semibold text-terracotta-deep">{t.groups.eyebrow}</p>
          <h2 id="groups-title" className="mt-2 text-3xl leading-tight font-extrabold xl:text-[2.1rem]">
            {t.groups.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6">
          {/* Блок «Группы»: число групп, общие факты и список названий 4 × 2 */}
          <Reveal className="relative rounded-[48px_160px_48px_48px] border border-line-soft bg-surface shadow-soft px-10 pt-10 pb-9 xl:px-12">
            <div className="grid grid-cols-[auto_1fr] items-center gap-x-8 gap-y-4 xl:grid-cols-[auto_1fr_1fr]">
              <div className="relative grid size-32 shrink-0 place-items-center">
                <Sun className="absolute inset-0 size-full animate-spin-slow" />
                <span className="relative font-display text-6xl leading-none font-black text-cocoa" aria-hidden="true">
                  {groupCount}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-2xl font-extrabold">
                  <span className="sr-only">{groupCount} </span>
                  {t.groups.groupsTitle}
                </h3>
                <ul className="mt-3 space-y-2">
                  <li className="flex items-center gap-2.5 font-medium">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun-soft text-terracotta-deep">
                      <UsersIcon className="size-4" />
                    </span>
                    {t.groups.groupsFacts[0]}
                  </li>
                  <li className="flex items-center gap-2.5 font-medium">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun-soft text-terracotta-deep">
                      <LanguageIcon className="size-4" />
                    </span>
                    {t.groups.groupsFacts[1]}
                  </li>
                </ul>
              </div>
              <p className="col-span-2 leading-relaxed text-cocoa-soft xl:col-span-1 xl:pr-16">{t.groups.groupsText}</p>
            </div>

            <ol aria-label={t.groups.groupsListLabel} className="mt-7 grid grid-cols-4 gap-3">
              {siteConfig.groupNames.map((name, i) => (
                <li
                  key={name}
                  className="flex items-center gap-2.5 rounded-2xl border border-line-soft bg-milk px-4 py-3 font-bold whitespace-nowrap text-cocoa"
                >
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: groupAccentColors[i % groupAccentColors.length] }}
                    aria-hidden="true"
                  />
                  {t.groups.groupName(name)}
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Блок «Питание»: асимметричный лист с четырьмя иллюстрациями */}
          <Reveal delay={120} className="relative rounded-[40px_120px_40px_120px] border border-line-soft bg-surface shadow-soft px-10 py-9 xl:px-12">
            <div className="flex items-center justify-between gap-10">
              <div className="max-w-md">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="text-2xl font-extrabold">{t.groups.mealsTitle}</h3>
                  <p className="rounded-full bg-coral-tint px-3.5 py-1 text-sm font-bold text-terracotta-deep">
                    {t.groups.mealsHighlight}
                  </p>
                </div>
                <p className="mt-3 leading-relaxed text-cocoa-soft">{t.groups.mealsText}</p>
              </div>

              <ol className="grid shrink-0 grid-cols-4 gap-5 xl:gap-8">
                {mealIcons.slice(0, mealsPerDay).map(({ Icon, shape }, i) => (
                  <li key={i} className="flex flex-col items-center gap-2 text-center">
                    <span
                      className={`grid size-[4.5rem] place-items-center border border-line-soft text-cocoa transition-transform hover:-translate-y-1 ${shape}`}
                    >
                      <Icon className="size-8" />
                    </span>
                    <span className="text-sm font-semibold">{t.groups.mealLabel(i + 1)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
