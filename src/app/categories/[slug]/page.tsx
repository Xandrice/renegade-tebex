import Link from "next/link";
import { notFound } from "next/navigation";
import { StoreShell } from "@/components/layout/StoreShell";
import { CategoryCatalog } from "@/components/store/CategoryCatalog";
import { buttonClass } from "@/components/ui/Button";
import { DiscordIcon, HeadsetIcon } from "@/components/ui/icons";
import { PageContainer } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/Section";
import { stripHtml } from "@/lib/format";
import { getDiscordInvite } from "@/lib/site";
import { getCategoryBySlug, isTebexConfigured } from "@/lib/tebex";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = isTebexConfigured()
    ? await getCategoryBySlug(slug).catch(() => null)
    : null;
  return { title: category?.name ?? "Category" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!isTebexConfigured()) {
    return (
      <StoreShell>
        <PageContainer>
          <EmptyState title="Tebex not configured" description="Add API keys to load categories." />
        </PageContainer>
      </StoreShell>
    );
  }

  const category = await getCategoryBySlug(slug).catch(() => null);
  if (!category) notFound();

  const discord = getDiscordInvite();
  const description =
    stripHtml(category.description ?? "") ||
    "Log in with FiveM before you buy, so we know who it's for. Final totals always come from Tebex.";

  return (
    <StoreShell>
      <div className="mx-auto w-full max-w-[1810px] px-5 pt-10 sm:pt-16 lg:pt-[100px]">
        <div className="flex flex-col border-y border-border lg:min-h-[800px] lg:flex-row">
          <aside className="border-b border-border py-10 lg:w-[320px] lg:shrink-0 lg:border-b-0 lg:border-r lg:px-5 lg:pb-16 lg:pt-[100px]">
            <h1 className="page-title text-[40px] lg:text-5xl">{category.name}</h1>
            <p className="mt-6 max-w-[242px] text-[15px] leading-[25.5px] text-muted-foreground max-lg:max-w-xl lg:mt-11">
              {description}
            </p>
            <Link
              href={discord ?? "/support"}
              {...(discord ? { target: "_blank", rel: "noopener noreferrer" } : null)}
              aria-label={discord ? "Join our Discord" : "Get support"}
              className={buttonClass({
                variant: "outline",
                size: "icon",
                className:
                  "mt-8 h-11 w-11 rounded-lg text-lg text-muted-foreground hover:text-foreground lg:mt-24",
              })}
            >
              {discord ? <DiscordIcon /> : <HeadsetIcon />}
            </Link>
          </aside>
          <CategoryCatalog key={category.id} packages={category.packages ?? []} />
        </div>
      </div>
    </StoreShell>
  );
}
