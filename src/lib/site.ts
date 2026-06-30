export const SITE_NAME = "Renegade";
export const SITE_BRAND = "Roleplay";
export const SITE_METADATA_TITLE = "Renegade Roleplay — Official Store";
export const SITE_METADATA_DESCRIPTION =
  "Support Renegade Roleplay and upgrade your experience — priority queue, cosmetic tokens, and perks delivered straight to your character.";

export const HOME_EYEBROW = "Renegade Roleplay · FiveM";
export const HOME_HEADLINE = "WELCOME TO THE RENEGADE ROLEPLAY STORE!";
export const HOME_SUBTITLE =
  "Support Renegade Roleplay while upgrading your experience. Priority queue gets you in faster, and tokens let you unlock cosmetics to personalize your character. Thanks for helping us keep the city alive.";
export const HERO_BADGE_TEXT = "Premium Roleplay Experience";

export const STAFF_DASHBOARD_URL = "https://dashboard.renegaderp.net";

/** Marketing banner shown across the top of the store. */
export const PROMO_BANNER_TEXT = "Thanks for supporting Renegade Roleplay — happy shopping!";

/** Trust stats shown under the hero. */
export const TRUST_STATS: { label: string }[] = [
  { label: "Premium Roleplay Experience" },
  { label: "Trusted by the Renegade Community" },
];

/** "What you get" offering cards — the things players actually buy. */
export const OFFERINGS: {
  icon: "queue" | "tokens" | "pass" | "gift";
  title: string;
  description: string;
}[] = [
  {
    icon: "queue",
    title: "Get In Front",
    description:
      "No more watching the queue crawl — get priority access and jump in ahead of the crowd during peak times.",
  },
  {
    icon: "tokens",
    title: "Cosmetic Tokens",
    description:
      "Leave your mark on the city with tokens for custom plates, unique citizen IDs, and personalized items no one else has.",
  },
  {
    icon: "pass",
    title: "Member Perks",
    description:
      "Unlock VIP benefits and member-only extras that level up your day-to-day roleplay in Los Santos.",
  },
  {
    icon: "gift",
    title: "Gift A Friend",
    description: "Surprise a friend with a gift card and let them choose their own perks.",
  },
];

/** Per-package trust badges (EchoRP-style) shown on each card. */
export const PACKAGE_TRUST: { icon: "delivery" | "secure" | "support"; title: string; subtitle: string }[] = [
  { icon: "delivery", title: "Instant Delivery", subtitle: "No waiting, automated delivery" },
  { icon: "secure", title: "Secure Transactions", subtitle: "Protected by Tebex Checkout" },
  { icon: "support", title: "Dedicated Support", subtitle: "Join our Discord community" },
];

/** Help-center FAQ shown on the homepage accordion. */
export const HOME_FAQ: { question: string; answer: string }[] = [
  {
    question: "How do I claim my priority/perks after purchase?",
    answer:
      "Priority roles and most tokens are assigned automatically by the bot once your purchase completes and your account is linked.",
  },
  {
    question: "How long does it take for my role/tokens to apply?",
    answer:
      "The Tebex bot works as fast as it can, but Discord rate limits can cause delays. If it has been over an hour, open a donator ticket.",
  },
  {
    question: "Why do I need to login with FiveM?",
    answer:
      "Logging in with FiveM links your purchase to the correct in-game character so we can deliver your perks in the city.",
  },
  {
    question: "Can I use a coupon or promo code?",
    answer: "Yes — apply your code on the cart page before you check out.",
  },
  {
    question: "What is the refund policy?",
    answer:
      "If you are not satisfied you may request a refund within 24 hours. Chargebacks or PayPal disputes result in a permanent ban from all of our services.",
  },
];

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export function getPromoCode() {
  return process.env.NEXT_PUBLIC_PROMO_CODE?.trim() || null;
}

export function getPromoBannerText() {
  return process.env.NEXT_PUBLIC_PROMO_BANNER?.trim() || PROMO_BANNER_TEXT;
}

export function getHeroImage() {
  return process.env.NEXT_PUBLIC_HERO_IMAGE?.trim() || null;
}

export function getDiscordInvite() {
  return process.env.NEXT_PUBLIC_DISCORD_INVITE?.trim() || null;
}

export function getSaleEndsAt() {
  const raw = process.env.NEXT_PUBLIC_SALE_ENDS_AT?.trim();
  if (!raw) return null;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? null : date;
}
