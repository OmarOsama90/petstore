import Image from "next/image";
import Link from "next/link";
import { routes, siteConfig } from "@/config";
import { cn } from "@/lib/utils";

export interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
  asLink?: boolean;
}

export function BrandMark({
  className,
  inverted = false,
  asLink = false,
}: BrandMarkProps) {
  const content = (
    <>
      <span
        className={cn(
          "relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl transition-transform duration-300 group-hover:rotate-[-8deg]",
          inverted ? "bg-cream" : "bg-forest",
        )}
      >
        <Image
          src="/images/new-store-icon.png"
          alt="New store"
          width={40}
          height={40}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-bold tracking-tight",
            inverted ? "text-cream" : "text-forest",
          )}
        >
          {siteConfig.name}
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-medium tracking-wide",
            inverted ? "text-sage" : "text-charcoal/55",
          )}
        >
          {siteConfig.nameAr}
        </span>
      </span>
    </>
  );

  const classes = cn("group inline-flex items-center gap-2.5", className);

  if (asLink) {
    return (
      <Link href={routes.store.home} className={classes} aria-label="نيو — الصفحة الرئيسية">
        {content}
      </Link>
    );
  }

  return <span className={classes}>{content}</span>;
}
