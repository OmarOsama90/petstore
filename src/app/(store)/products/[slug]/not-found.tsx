import Link from "next/link";
import { ArrowLeftIcon, Container, PawIcon } from "@/components/shared";
import { routes } from "@/config";

export default function ProductNotFound() {
  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-16 sm:py-24">
      <div className="w-full max-w-xl rounded-[32px] border border-sage/25 bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sage/20 text-forest">
          <PawIcon className="h-10 w-10" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-forest sm:text-3xl">المنتج غير موجود</h1>
        <p className="mt-3 text-sm leading-7 text-charcoal/65 sm:text-base">
          لم نعثر على المنتج الذي تبحث عنه. ربما تم تغيير الرابط أو أن المنتج لم يعد متاحاً.
        </p>
        <Link
          href={routes.store.shop}
          className="group mt-7 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-bold text-cream transition-all duration-300 hover:bg-forest/90 hover:shadow-lg active:scale-[0.98]"
        >
          العودة إلى المتجر
          <ArrowLeftIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </Link>
      </div>
    </Container>
  );
}
