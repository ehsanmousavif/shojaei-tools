import {
  AlertOctagon,
  Ban,
  Check,
  Clock,
} from "lucide-react";
import {
  ORDER_STATUS_META,
  ORDER_WORKFLOW_STEPS,
  getOrderWorkflowStepIndex,
} from "@/constants/order-status";
import { cn } from "@/lib/cn";
import { toPersianDigits } from "@/lib/format";
import type { OrderStatus } from "@/types/order";

interface OrderTimelineProps {
  status: OrderStatus;
  updatedAtLabel?: string;
  statusNote?: string;
}

export function OrderTimeline({
  status,
  updatedAtLabel,
  statusNote,
}: OrderTimelineProps) {
  const isCancelled = status === "cancelled";
  const isPaymentFailed = status === "payment_failed";

  if (isCancelled || isPaymentFailed) {
    const meta = ORDER_STATUS_META[status];
    return (
      <div className="rounded-xl bg-danger-bg p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-canvas text-danger">
            {isCancelled ? (
              <Ban className="h-5 w-5" aria-hidden="true" />
            ) : (
              <AlertOctagon className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-base font-bold text-danger">{meta.label}</h3>
            <p className="text-sm leading-6 text-ink-secondary">
              {statusNote ?? meta.description}
            </p>
            {updatedAtLabel ? (
              <p className="text-xs text-ink-muted">
                آخرین بروزرسانی: {updatedAtLabel}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  const currentStepIndex = getOrderWorkflowStepIndex(status);

  return (
    <div className="rounded-xl bg-surface p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-ink">مراحل پیگیری سفارش</h3>
        {updatedAtLabel ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            آخرین بروزرسانی: {updatedAtLabel}
          </span>
        ) : null}
      </div>

      {/* Responsive step timeline: horizontal on lg+, vertical on mobile/tablet */}
      <ol className="grid grid-cols-1 gap-4 lg:grid-cols-6 lg:gap-3">
        {ORDER_WORKFLOW_STEPS.map((step, index) => {
          const isCompleted = index < currentStepIndex || status === "delivered";
          const isCurrent = index === currentStepIndex && status !== "delivered";

          return (
            <li
              key={step.status}
              className={cn(
                "relative flex items-start gap-3 rounded-lg p-3 lg:flex-col lg:items-center lg:text-center",
                isCurrent
                  ? "bg-brand-soft"
                  : isCompleted
                  ? "bg-canvas"
                  : "bg-surface-strong/40"
              )}
            >
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  isCompleted
                    ? "bg-success text-white"
                    : isCurrent
                    ? "bg-brand text-white"
                    : "bg-surface-strong text-ink-muted"
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  toPersianDigits(index + 1)
                )}
              </div>

              <div className="flex flex-col gap-0.5">
                <span
                  className={cn(
                    "text-xs sm:text-sm font-bold leading-5",
                    isCurrent
                      ? "text-brand"
                      : isCompleted
                      ? "text-ink"
                      : "text-ink-muted"
                  )}
                >
                  {step.label}
                </span>
                <span className="text-[11px] leading-4 text-ink-muted lg:hidden">
                  {step.description}
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {statusNote ? (
        <p className="mt-4 rounded-lg bg-canvas px-4 py-3 text-xs sm:text-sm text-ink-secondary">
          {statusNote}
        </p>
      ) : null}
    </div>
  );
}
