import { Container } from "@/components/shared";

export function CheckoutLoadingState() {
  return (
    <Container className="py-10">
      <div aria-busy="true" aria-label="جاري تحميل صفحة إتمام الطلب">
        <div className="h-32 animate-pulse rounded-3xl border border-forest/10 bg-white/70 p-6">
          <div className="h-4 w-40 animate-pulse rounded-full bg-forest/10" />
          <div className="mt-5 h-8 w-52 animate-pulse rounded-full bg-forest/10" />
          <div className="mt-4 h-3 w-80 max-w-full animate-pulse rounded-full bg-forest/10" />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
          <div className="space-y-6">
            <div className="h-64 animate-pulse rounded-3xl border border-forest/10 bg-white/70" />
            <div className="h-80 animate-pulse rounded-3xl border border-forest/10 bg-white/70" />
          </div>
          <div className="h-96 animate-pulse rounded-3xl border border-forest/10 bg-white/70" />
        </div>
      </div>
    </Container>
  );
}
