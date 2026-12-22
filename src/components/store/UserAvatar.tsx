import Image from "next/image";
import { cn } from "@/components/ui/cn";
import { UserIcon } from "@/components/ui/icons";

export function UserAvatar({ src, className }: { src?: string | null; className?: string }) {
  return (
    <span
      className={cn(
        "relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden bg-elevated text-xl text-muted-foreground",
        className
      )}
    >
      {/* Avatar hosts vary by login provider, so these skip the image optimizer and its host list. */}
      {src ? <Image src={src} alt="" fill unoptimized className="object-cover" /> : <UserIcon />}
    </span>
  );
}
