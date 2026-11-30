import Image from "next/image";
import Link from "next/link";
import { routes, siteConfig } from "@/config";
import { cn } from "@/lib/utils";

// ضع ملف الشعار هنا: public/images/logo.png (الشعار نفسه يحتوي على الاسم)
const LOGO_SRC = "/images/logo.png";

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
    <span
      className={cn(
        "inline-flex items-center transition-transform duration-300 group-hover:scale-105",
        inverted && "rounded-xl bg-cream p-1.5",
      )}
    >
      <Image
        src={LOGO_SRC}
        alt={siteConfig.nameAr}
        width={0}
        height={0}
        sizes="160px"
        priority
        className="h-12 w-auto"
      />
    </span>
  );

  const classes = cn("group inline-flex items-center", className);

  if (asLink) {
    return (
      <Link href={routes.store.home} className={classes} aria-label="نيو — الصفحة الرئيسية">
        {content}
      </Link>
    );
  }

  return <span className={classes}>{content}</span>;
}
