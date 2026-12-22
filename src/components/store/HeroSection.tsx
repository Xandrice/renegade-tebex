import Image from "next/image";
import {
  BoltIcon,
  CrownIcon,
  GemIcon,
  GiftIcon,
  StarIcon,
  type IconProps,
} from "@/components/ui/icons";
import {
  getHeroImage,
  getPromoCode,
  HOME_EYEBROW,
  HOME_HEADLINE,
  HOME_SUBTITLE,
  OFFERINGS,
  TRUST_STATS,
} from "@/lib/site";
import type { TebexSidebarModule } from "@/lib/tebex-types";
import { DiscordCard } from "./DiscordCard";
import { SupporterCard } from "./SupporterCard";

const OFFERING_ICONS: Record<
  (typeof OFFERINGS)[number]["icon"],
  (props: IconProps) => React.ReactNode
> = {
  queue: BoltIcon,
  tokens: GemIcon,
  pass: CrownIcon,
  gift: GiftIcon,
};

export function HeroSection({ modules }: { modules: TebexSidebarModule[] }) {
  const code = getPromoCode();

  return (
    <section className="mx-auto grid w-full max-w-[1840px] gap-10 px-5 pt-10 sm:pt-14 lg:grid-cols-[1.3fr_1fr] lg:pt-[72px] xl:px-6">
      <div className="flex flex-col">
        <p className="eyebrow">{code ? `Discount using: ${code}` : HOME_EYEBROW}</p>

        <h1 className="headline mt-6 text-[clamp(28px,7.6vw,48px)] leading-[1.23] lg:text-[clamp(34px,2.7vw,48px)]">
          {HOME_HEADLINE.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-[760px] text-[15px] font-medium leading-6 text-foreground lg:mt-10">
          {HOME_SUBTITLE}
        </p>

        <ul className="mt-10 grid gap-[15px] sm:grid-cols-2 lg:mt-[68px]">
          {OFFERINGS.map((offer) => {
            const Icon = OFFERING_ICONS[offer.icon];
            return (
              <li
                key={offer.title}
                className="tile tile-hover group flex min-h-[76px] items-center gap-3.5 px-6 py-3"
              >
                <Icon className="shrink-0 text-lg text-muted-foreground transition-colors duration-200 group-hover:text-accent-text" />
                <div>
                  <h2 className="text-[13px] font-bold uppercase leading-[18px] tracking-[0.06em] text-muted-foreground transition-colors duration-200 group-hover:text-accent-text">
                    {offer.title}
                  </h2>
                  <p className="text-[11.5px] leading-[15px] text-subtle-foreground">
                    {offer.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-[15px] grid gap-[15px] sm:grid-cols-2 lg:mt-auto lg:pt-10">
          <SupporterCard modules={modules} />
          <DiscordCard />
        </div>
      </div>

      <div className="group relative aspect-[5/4] overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[598px]">
        <Image
          src={getHeroImage()}
          alt=""
          fill
          preload
          className="object-cover"
          sizes="(min-width: 1024px) 42vw, 100vw"
        />
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-4 rounded-xl border border-white/8 bg-[rgba(20,22,28,0.72)] px-4 py-3.5 backdrop-blur-md sm:inset-x-[30px] sm:bottom-[30px] sm:px-6">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm text-white">
            <StarIcon />
          </span>
          <div>
            <p className="text-base font-semibold leading-5 tracking-tight text-white">
              {TRUST_STATS[0].label}
            </p>
            <p className="text-[13px] leading-5 text-white/60">{TRUST_STATS[1].label}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
