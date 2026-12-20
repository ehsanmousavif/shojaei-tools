import type { Address, CustomerProfile } from "@/types/customer";

export const INITIAL_CUSTOMER: CustomerProfile = {
  id: "cust-101",
  firstName: "مهدی",
  lastName: "شجاعی‌نسب",
  phone: "09123456789",
  email: "mahdi.shojaei@example.ir",
  nationalCode: "0019283746",
  joinedAt: "۱۴۰۴/۰۲/۱۴",
};

export const INITIAL_ADDRESSES: readonly Address[] = [
  {
    id: "addr-1",
    title: "کارگاه مرکزی",
    recipientName: "مهدی شجاعی‌نسب",
    phone: "09123456789",
    province: "تهران",
    city: "تهران",
    fullAddress:
      "جاده قدیم کرج، شهرک صنعتی چهاردانگه، خیابان سوم فلزکاران، پلاک ۱۸، کارگاه تاسیسات پارسیان",
    postalCode: "3319845123",
    isDefault: true,
  },
  {
    id: "addr-2",
    title: "دفتر پروژه سعادت‌آباد",
    recipientName: "حسین کریمی",
    phone: "09129876543",
    province: "تهران",
    city: "تهران",
    fullAddress:
      "سعادت‌آباد، بلوار فرهنگ، خیابان بیستم شرقی، پلاک ۲۴، طبقه دوم، واحد ۵",
    postalCode: "1997764310",
    isDefault: false,
  },
] as const;
