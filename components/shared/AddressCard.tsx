"use client";

import { CheckCircle2, MapPin, Pencil, Phone, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { formatPhoneDisplay, toPersianDigits } from "@/lib/format";
import type { Address } from "@/types/customer";

interface AddressCardProps {
  address: Address;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (id: string) => void;
  onEdit?: (address: Address) => void;
  onDelete?: (id: string) => void;
  onSetDefault?: (id: string) => void;
}

export function AddressCard({
  address,
  selectable = false,
  selected = false,
  onSelect,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) {
  const showSelectAction = Boolean(selectable && !selected && onSelect);
  const showDefaultAction = Boolean(!address.isDefault && onSetDefault);
  const showFooterActions =
    showSelectAction || showDefaultAction || Boolean(onEdit) || Boolean(onDelete);

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-4 rounded-2xl p-4 transition-colors",
        selected
          ? "bg-brand-soft ring-2 ring-brand"
          : "bg-surface hover:bg-surface-strong/60"
      )}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {selectable && onSelect ? (
              <button
                type="button"
                onClick={() => onSelect(address.id)}
                className="flex items-center gap-2 text-right cursor-pointer"
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
                    selected
                      ? "border-brand bg-brand text-white"
                      : "border-ink-muted bg-canvas"
                  )}
                >
                  {selected ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : null}
                </span>
                <span className="text-base font-bold text-ink">
                  {address.title}
                </span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
                <h3 className="text-base font-bold text-ink">{address.title}</h3>
              </div>
            )}

            {address.isDefault ? (
              <Badge tone="brand">پیش‌فرض</Badge>
            ) : null}
          </div>

          {selectable && selected ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-brand">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              نشانی انتخاب‌شده
            </span>
          ) : null}
        </div>

        <p className="text-sm leading-6 text-ink-secondary">
          {address.province}، {address.city}، {address.fullAddress}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
          <span>گیرنده: {address.recipientName}</span>
          <span className="inline-flex items-center gap-1">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span dir="ltr">{formatPhoneDisplay(address.phone)}</span>
          </span>
          <span>
            کد پستی: <span dir="ltr">{toPersianDigits(address.postalCode)}</span>
          </span>
        </div>
      </div>

      {showFooterActions ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            {showSelectAction && onSelect ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onSelect(address.id)}
              >
                ارسال به این نشانی
              </Button>
            ) : null}

            {showDefaultAction && onSetDefault ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onSetDefault(address.id)}
              >
                تنظیم به‌عنوان پیش‌فرض
              </Button>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5">
            {onEdit ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(address)}
                aria-label={`ویرایش نشانی ${address.title}`}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ویرایش</span>
              </Button>
            ) : null}

            {onDelete ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(address.id)}
                className="text-danger hover:bg-danger-bg hover:text-danger"
                aria-label={`حذف نشانی ${address.title}`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>حذف</span>
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
