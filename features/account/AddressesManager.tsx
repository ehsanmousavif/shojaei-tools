"use client";

import { useState } from "react";
import { MapPin, Plus } from "lucide-react";
import { AddressCard } from "@/components/shared/AddressCard";
import { AddressForm } from "@/components/shared/AddressForm";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/providers/StoreProvider";
import type { Address, AddressFormValues } from "@/types/customer";

export function AddressesManager() {
  const { addresses, addAddress, updateAddress, deleteAddress, setDefaultAddress } =
    useStore();

  const [isAdding, setIsAdding] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  function handleAdd(values: AddressFormValues) {
    addAddress(values);
    setIsAdding(false);
  }

  function handleUpdate(values: AddressFormValues) {
    if (!editingAddress) return;
    updateAddress(editingAddress.id, values);
    setEditingAddress(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">
            نشانی‌های ثبت‌شده
          </h1>
          <p className="mt-1 text-sm text-ink-secondary">
            نشانی کارگاه، دفتر یا محل تحویل سفارش‌های خود را ثبت و مدیریت کنید.
          </p>
        </div>

        {!isAdding && !editingAddress ? (
          <Button
            variant="primary"
            size="md"
            onClick={() => setIsAdding(true)}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>افزودن نشانی جدید</span>
          </Button>
        ) : null}
      </div>

      {isAdding ? (
        <div className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-ink">ثبت نشانی جدید</h2>
          <AddressForm
            submitLabel="ثبت نشانی جدید"
            onSubmit={handleAdd}
            onCancel={() => setIsAdding(false)}
          />
        </div>
      ) : null}

      {editingAddress ? (
        <div className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-ink">
            ویرایش نشانی «{editingAddress.title}»
          </h2>
          <AddressForm
            key={editingAddress.id}
            initialValues={{
              title: editingAddress.title,
              recipientName: editingAddress.recipientName,
              phone: editingAddress.phone,
              province: editingAddress.province,
              city: editingAddress.city,
              fullAddress: editingAddress.fullAddress,
              postalCode: editingAddress.postalCode,
              isDefault: editingAddress.isDefault,
            }}
            submitLabel="ذخیره تغییرات نشانی"
            onSubmit={handleUpdate}
            onCancel={() => setEditingAddress(null)}
          />
        </div>
      ) : null}

      {addresses.length === 0 ? (
        <EmptyState
          icon={<MapPin className="h-7 w-7" aria-hidden="true" />}
          title="هنوز نشانی ثبت نکرده‌اید"
          description="برای ارسال سریع‌تر سفارش‌ها، حداقل یک نشانی تحویل ثبت کنید."
          actionLabel="افزودن اولین نشانی"
          onAction={() => setIsAdding(true)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onEdit={(addr) => {
                setIsAdding(false);
                setEditingAddress(addr);
              }}
              onDelete={deleteAddress}
              onSetDefault={setDefaultAddress}
            />
          ))}
        </div>
      )}
    </div>
  );
}
