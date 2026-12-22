import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/Section";
import { FAQ_IMAGE, HOME_FAQ } from "@/lib/site";
import { FaqAccordion } from "./FaqAccordion";

export function FaqSection() {
  return (
    <section>
      <SectionHeading
        eyebrow="Assistance center"
        title="Frequently asked questions"
        className="mb-10"
      />
      <div className="grid gap-10 lg:grid-cols-[787fr_523fr] lg:gap-[60px]">
        <div>
          <FaqAccordion items={HOME_FAQ} />
          <p className="mt-6 px-4 text-[13px] text-subtle-foreground">
            Still stuck?{" "}
            <Link
              href="/support"
              className="rounded-sm font-semibold text-accent-text hover:underline"
            >
              Open a support ticket
            </Link>
          </p>
        </div>
        <div className="relative hidden aspect-[523/653] overflow-hidden rounded-3xl shadow-panel lg:block">
          <Image src={FAQ_IMAGE} alt="" fill className="object-cover" sizes="523px" />
        </div>
      </div>
    </section>
  );
}
