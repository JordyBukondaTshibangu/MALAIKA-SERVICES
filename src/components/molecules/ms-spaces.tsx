import Image from "next/image";
import { useTranslations } from "next-intl";

import { spaceServices, contactHref } from "@/data/services";
import Reveal, { RevealGroup, RevealItem } from "@/components/motion/reveal";
import SectionHeading from "@atoms/section-heading";
import TextLink from "@atoms/text-link";
import { ButtonLink } from "@atoms/button";

type Props = { detailed?: boolean };

// Workspaces + business support, on the brand navy. `detailed` shows the full
// Plaquette text and a per-service call to action (services page).
export default function Spaces({ detailed = false }: Props) {
  const t = useTranslations("Spaces");
  const home = useTranslations("HomePage.spaces");

  return (
    <section id="espaces" aria-labelledby="espaces-title" className="relative scroll-mt-16 overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-sky/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -left-40 size-[30rem] rounded-full bg-leaf/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="espaces-title"
              tone="light"
              title={detailed ? t("title") : home("title")}
              description={detailed ? t("description") : home("description")}
            />
            <Reveal delay={0.1} className="mt-6 text-white/70">
              {t("availability")}
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative">
            <Image
              src="/assets/malaika-coworking.jpg"
              alt={t("image_alt")}
              width={1600}
              height={1065}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[3/2] w-full rounded-[2rem] object-cover ring-1 ring-white/10"
            />
            <div aria-hidden className="absolute -bottom-4 -right-4 -z-10 size-32 rounded-[2rem] bg-leaf/30 md:-bottom-5 md:-right-5 md:size-40" />
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {spaceServices.map(({ key, icon: Icon }) => (
            <RevealItem key={key} className="group flex flex-col bg-ink p-7 transition-colors duration-300 hover:bg-ink-soft md:p-8">
              <Icon
                size={30}
                strokeWidth={1.5}
                aria-hidden
                className="text-leaf transition-transform duration-500 group-hover:-translate-y-1"
              />
              <h3 className="mt-6 text-xl font-semibold !text-white">{t(`${key}.title`)}</h3>
              <p className={`mt-3 text-white/70 ${detailed ? "" : "line-clamp-3"}`}>{t(`${key}.description`)}</p>
              {detailed && (
                <TextLink tone="light" href={contactHref(key)} className="mt-auto pt-6">
                  {t(`${key}.cta`)}
                </TextLink>
              )}
            </RevealItem>
          ))}
        </RevealGroup>

        <h3 className="sr-only">{t("gallery.title")}</h3>
        <RevealGroup className="mt-6 grid gap-5 md:grid-cols-[1.6fr_1fr]">
          {[
            { src: "/assets/malaika-salle-reunion.jpg", w: 1600, h: 1065, key: "meeting", cls: "aspect-[3/2]" },
            { src: "/assets/malaika-casiers.jpg", w: 1207, h: 1600, key: "lockers", cls: "aspect-[4/5] md:row-span-2 md:aspect-auto md:h-full" },
            { src: "/assets/malaika-bureau-prive.jpg", w: 1600, h: 1065, key: "office", cls: "aspect-[3/2]" },
          ].map((img) => (
            <RevealItem key={img.key} className={`group relative overflow-hidden rounded-[2rem] ${img.cls.includes("row-span") ? "md:row-span-2" : ""}`}>
              <Image
                src={img.src}
                alt={t(`gallery.${img.key}`)}
                width={img.w}
                height={img.h}
                sizes="(min-width: 768px) 50vw, 100vw"
                className={`w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04] ${img.cls}`}
              />
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
              <p className="absolute bottom-5 left-6 font-display text-lg font-semibold text-white">{t(`gallery.${img.key}`)}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-white/5 p-7 ring-1 ring-white/10 md:flex-row md:items-center md:p-8">
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold !text-white">{t("visit_title")}</h3>
            <p className="mt-2 text-white/70">{t("visit_description")}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href={contactHref("visit")} variant="light">
              {t("visit_cta")}
            </ButtonLink>
            {!detailed && (
              <ButtonLink href={{ pathname: "/services", hash: "espaces" }} variant="ghost-light">
                {home("link")}
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
