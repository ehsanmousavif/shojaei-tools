export const STORE_INFO = {
  name: "فروشگاه ابزار شجاعی",
  englishName: "Shujaei Tools",
  tagline: "تامین‌کننده تخصصی ابزارآلات صنعتی، ساختمانی و کارگاهی",
  phone: "۰۲۱-۶۶۷۳۴۸۹۰",
  phoneHref: "tel:+982166734890",
  supportHours: "شنبه تا چهارشنبه ۸:۳۰ تا ۱۷:۳۰ — پنج‌شنبه ۸:۳۰ تا ۱۳:۳۰",
  email: "info@shujaei-tools.ir",
  address: "تهران، خیابان امام خمینی، میدان حسن‌آباد، پاساژ ابزار شجاعی، پلاک ۴۲",
} as const;

export const SHIPPING_CONFIG = {
  standardCost: 120_000,
  freeShippingThreshold: 5_000_000,
  estimatedDeliveryLabel: "۲ تا ۴ روز کاری در سراسر کشور",
} as const;

export const PAGINATION_CONFIG = {
  productsPerPage: 8,
} as const;

export const AUTH_CONFIG = {
  otpLength: 5,
  otpResendSeconds: 90,
  demoOtpHint: "۱۲۳۴۵",
} as const;

export const PRODUCT_SORT_OPTIONS = [
  { value: "popular", label: "پرفروش‌ترین" },
  { value: "newest", label: "جدیدترین" },
  { value: "price_asc", label: "ارزان‌ترین" },
  { value: "price_desc", label: "گران‌ترین" },
  { value: "discount", label: "بیشترین تخفیف" },
] as const;
