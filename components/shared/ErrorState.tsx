import { AlertTriangle } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface ErrorStateProps {
  title?: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "خطا در نمایش اطلاعات",
  description,
  actionLabel,
  actionHref,
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center justify-center rounded-xl bg-danger-bg px-6 py-12 text-center",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-canvas text-danger">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="text-base sm:text-lg font-bold text-ink">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-ink-secondary">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onRetry ? (
          <Button variant="secondary" size="md" onClick={onRetry}>
            {actionLabel ?? "تلاش مجدد"}
          </Button>
        ) : null}
        {actionHref ? (
          <ButtonLink href={actionHref} variant="primary" size="md">
            {actionLabel ?? "بازگشت به فروشگاه"}
          </ButtonLink>
        ) : null}
      </div>
    </div>
  );
}
