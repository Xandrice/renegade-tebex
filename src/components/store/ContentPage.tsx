import { notFound } from "next/navigation";
import { StoreShell } from "@/components/layout/StoreShell";
import { MarkdownContent } from "@/components/store/MarkdownContent";
import { PageContainer, PageHeader } from "@/components/ui/PageHeader";
import { getMarkdownContent } from "@/lib/content";
import { SITE_NAME } from "@/lib/site";

export function createContentPage(file: string, title: string, description?: string) {
  return async function ContentRoutePage() {
    const content = await getMarkdownContent(file);
    if (!content) notFound();

    return (
      <StoreShell>
        <PageContainer>
          <PageHeader eyebrow={SITE_NAME} title={title} description={description} />
          {/* The header already shows the title, so skip the file's own first heading. */}
          <MarkdownContent content={content.replace(/^\s*# .*\r?\n/, "")} />
        </PageContainer>
      </StoreShell>
    );
  };
}
