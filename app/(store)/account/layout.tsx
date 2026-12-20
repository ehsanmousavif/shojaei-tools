import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { AccountSidebar } from "@/features/account/AccountSidebar";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <div className="py-8 sm:py-10">
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <AccountSidebar />
          </div>
          <div className="lg:col-span-9">{children}</div>
        </div>
      </Container>
    </div>
  );
}
