"use client";

import { useState } from "react";
import { SearchIcon } from "@/components/ui/icons";
import { matchesSearch } from "@/lib/package-view";
import type { TebexPackage } from "@/lib/tebex-types";
import { PackageCard } from "./PackageCard";

export function CategoryCatalog({ packages }: { packages: TebexPackage[] }) {
  const [query, setQuery] = useState("");
  const visible = packages.filter((pkg) => matchesSearch(pkg, query));

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <label className="flex h-[76px] items-center gap-4 border-b border-border px-5 text-muted-foreground focus-within:text-foreground sm:px-[50px]">
        <SearchIcon className="shrink-0 text-base" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search packages..."
          aria-label="Search packages"
          className="h-full w-full bg-transparent text-base text-foreground outline-none placeholder:text-subtle-foreground"
        />
      </label>

      {visible.length ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {visible.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} eager={i < 4} className="animate-fade" />
          ))}
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-28 text-subtle-foreground">
          <SearchIcon className="text-3xl opacity-60" />
          <p className="label-caps text-center" role="status">
            {query ? "No packages match your search" : "No packages found in this category"}
          </p>
        </div>
      )}
    </div>
  );
}
