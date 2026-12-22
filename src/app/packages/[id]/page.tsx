import { notFound } from "next/navigation";
import { StoreShell } from "@/components/layout/StoreShell";
import { PackageDetailClient } from "@/components/store/PackageDetailClient";
import { PageContainer } from "@/components/ui/PageHeader";
import {
  categoryHref,
  getAllPackages,
  getCategories,
  getPackageById,
  isTebexConfigured,
} from "@/lib/tebex";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pkg = isTebexConfigured()
    ? await getPackageById(id).catch(() => null)
    : null;
  return { title: pkg?.name ?? "Package" };
}

export default async function PackagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!isTebexConfigured()) notFound();

  const pkg = await getPackageById(id).catch(() => null);
  if (!pkg) notFound();

  const [allPackages, categories] = await Promise.all([
    getAllPackages().catch(() => []),
    getCategories(false).catch(() => []),
  ]);
  const category = categories.find((c) => c.id === pkg.category.id);
  const siblings = allPackages.filter((p) => p.category.id === pkg.category.id);
  const position = siblings.findIndex((p) => p.id === pkg.id) + 1;
  const related = siblings.filter((p) => p.id !== pkg.id).slice(0, 4);

  return (
    <StoreShell>
      <PageContainer>
        <PackageDetailClient
          key={pkg.id}
          pkg={pkg}
          position={position}
          related={related}
          backHref={category ? categoryHref(category) : "/"}
        />
      </PageContainer>
    </StoreShell>
  );
}
