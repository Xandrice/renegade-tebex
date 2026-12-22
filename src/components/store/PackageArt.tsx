import Image from "next/image";
import { cn } from "@/components/ui/cn";

/** Product picture on the shared recessed backdrop. Shows the whole image, never crops it. */
export function PackageArt({
  src,
  alt,
  sizes,
  eager,
  className,
}: {
  src: string | null | undefined;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("art-frame", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          loading={eager ? "eager" : "lazy"}
          className="object-contain"
          sizes={sizes}
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-xs text-subtle-foreground">
          No preview
        </span>
      )}
    </div>
  );
}
