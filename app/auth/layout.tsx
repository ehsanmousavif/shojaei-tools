import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Wrench } from "lucide-react";
import { STORE_INFO } from "@/constants/store";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="bg-canvas border-b border-line">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
              <Wrench className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="text-base font-extrabold text-ink">
              {STORE_INFO.name}
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span>بازگشت به فروشگاه</span>
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-xl bg-canvas p-6 sm:p-8">
          {children}
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-ink-muted">
        ورود امن مشتریان — {STORE_INFO.name}
      </footer>
    </div>
  );
}
