import Link from "next/link";
import {
  Clock,
  Headphones,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import { Price } from "@/components/shared/TomanIcon";
import { Container } from "@/components/ui/Container";
import { SHIPPING_CONFIG, STORE_INFO } from "@/constants/store";
import { CATEGORIES } from "@/data/categories";

const TRUST_FEATURES = [
  {
    icon: ShieldCheck,
    title: "ضمانت اصالت و گارانتی",
    description: "عرضه مستقیم ابزارآلات اصلی با گارانتی معتبر شرکتی",
  },
  {
    icon: Truck,
    title: "ارسال سریع سراسری",
    description: (
      <>
        ارسال رایگان سفارش‌های بالای{" "}
        <Price
          amount={SHIPPING_CONFIG.freeShippingThreshold}
          iconClassName="size-3.5 mb-0.5"
        />
      </>
    ),
  },
  {
    icon: Headphones,
    title: "مشاوره تخصصی انتخاب ابزار",
    description: "پشتیبانی فنی پیش و پس از خرید توسط کارشناسان ابزار",
  },
] as const;

export function StoreFooter() {
  return (
    <footer className="mt-auto bg-dark text-white">
      {/* Trust Strip */}
      <div className="border-b border-white/10">
        <Container className="py-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRUST_FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex items-start gap-3.5 rounded-2xl bg-dark-elevated p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-sm font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-xs leading-5 text-white/70">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>

      {/* Main Footer Columns */}
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-extrabold text-white">
                  {STORE_INFO.name}
                </span>
                <span className="text-xs text-white/60">
                  {STORE_INFO.englishName}
                </span>
              </div>
            </Link>
            <p className="text-xs leading-6 text-white/70">
              {STORE_INFO.tagline}. ارائه ابزارآلات برقی، دستی، اندازه‌گیری،
              جوشکاری و تجهیزات ایمنی برای صنعت‌گران، پیمانکاران و کارگاه‌های
              تخصصی.
            </p>
          </div>

          {/* Categories Column */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-white">دسته‌بندی محصولات</h3>
            <ul className="flex flex-col gap-2 text-xs text-white/75">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="hover:text-brand-on-dark-on-dark transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Shortcuts */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-white">دسترسی مشتریان</h3>
            <ul className="flex flex-col gap-2 text-xs text-white/75">
              <li>
                <Link
                  href="/products"
                  className="hover:text-brand-on-dark transition-colors"
                >
                  فهرست همه محصولات
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="hover:text-brand-on-dark transition-colors"
                >
                  سبد خرید
                </Link>
              </li>
              <li>
                <Link
                  href="/account/orders"
                  className="hover:text-brand-on-dark transition-colors"
                >
                  پیگیری سفارش‌ها
                </Link>
              </li>
              <li>
                <Link
                  href="/account/addresses"
                  className="hover:text-brand-on-dark transition-colors"
                >
                  مدیریت نشانی‌ها
                </Link>
              </li>
              <li>
                <Link
                  href="/account/profile"
                  className="hover:text-brand-on-dark transition-colors"
                >
                  اطلاعات حساب کاربری
                </Link>
              </li>
              <li>
                <Link
                  href="/auth/login"
                  className="hover:text-brand-on-dark transition-colors"
                >
                  ورود به حساب کاربری
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-white">اطلاعات تماس</h3>
            <ul className="flex flex-col gap-3 text-xs leading-5 text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-on-dark"
                  aria-hidden="true"
                />
                <span>{STORE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-brand-on-dark"
                  aria-hidden="true"
                />
                <a
                  href={STORE_INFO.phoneHref}
                  dir="ltr"
                  className="hover:text-brand-on-dark-on-dark transition-colors"
                >
                  {STORE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-brand-on-dark"
                  aria-hidden="true"
                />
                <span dir="ltr">{STORE_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-on-dark"
                  aria-hidden="true"
                />
                <span>{STORE_INFO.supportHours}</span>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>
            تمامی حقوق این وب‌سایت متعلق به {STORE_INFO.name} است.
          </p>
          <p>طراحی و پیاده‌سازی رابط کاربری فروشگاه مشتریان</p>
        </Container>
      </div>
    </footer>
  );
}
