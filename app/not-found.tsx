import { SearchX } from "lucide-react";
import { StoreFooter } from "@/components/layout/StoreFooter";
import { StoreHeader } from "@/components/layout/StoreHeader";
import { EmptyState } from "@/components/shared/EmptyState";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <StoreHeader />
      <main className="flex-1 py-16">
        <Container>
          <EmptyState
            icon={<SearchX className="h-7 w-7" aria-hidden="true" />}
            title="صفحه مورد نظر پیدا نشد"
            description="ممکن است نشانی صفحه تغییر کرده باشد یا کالای جستجو شده دیگر در فروشگاه موجود نباشد."
            actionLabel="بازگشت به صفحه اصلی"
            actionHref="/"
          />
        </Container>
      </main>
      <StoreFooter />
    </div>
  );
}
