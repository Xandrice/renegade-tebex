import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  HOME_EYEBROW,
  HOME_HEADLINE,
  HOME_SUBTITLE,
  getDiscordInvite,
  getHeroImage,
} from "@/lib/site";
import type { TebexCategory } from "@/lib/tebex-types";
import { SocialProofBar } from "./SocialProofBar";

export function HeroSection({
  heroFallbackImage,
}: {
  categories?: TebexCategory[];
  heroFallbackImage?: string | null;
}) {
  const configuredHero = getHeroImage();
  const heroImage =
    configuredHero?.startsWith("http") ? configuredHero : heroFallbackImage ?? null;
  const discord = getDiscordInvite();

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        {heroImage ? (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <div className="h-full bg-[radial-gradient(ellipse_at_top,#101a2e_0%,#0a0e16_55%,#07090f_100%)]" />
        )}
        <div className="absolute inset-0 gta-hero-overlay" />
        <div className="echo-grid-bg absolute inset-0" />
        <div className="gta-noise absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6 sm:py-24">
        <p className="gta-eyebrow">{HOME_EYEBROW}</p>

        <h1 className="gta-heading text-4xl text-foreground sm:text-5xl lg:text-[3.5rem]">
          {HOME_HEADLINE}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          {HOME_SUBTITLE}
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Link href="/store">
            <Button variant="gta" size="lg">
              Browse the store
            </Button>
          </Link>
          {discord ? (
            <Link href={discord} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="gap-2 border-border-strong">
                <MessageCircle className="h-4 w-4" />
                Join Discord
              </Button>
            </Link>
          ) : null}
        </div>

        <SocialProofBar className="pt-2" />
      </div>
    </section>
  );
}
