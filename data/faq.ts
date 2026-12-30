import { SHIPPING_CONFIG } from "@/constants/store";
import { formatPrice } from "@/lib/format";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  icon:
    | "shopping-bag"
    | "truck"
    | "shield-check"
    | "wrench"
    | "rotate-ccw"
    | "package-check";
}

export const HOME_FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-order",
    question: "چگونه سفارش خود را در فروشگاه ابزار شجاعی ثبت کنم؟",
    answer:
      "ابزار مورد نظر خود را از میان دسته‌بندی‌ها یا جستجو انتخاب کرده و با تعیین تعداد به سبد خرید اضافه کنید. سپس در صفحه تسویه حساب نشانی تحویل را انتخاب یا ثبت کرده و با تایید مبلغ نهایی، سفارش خود را تکمیل نمایید.",
    icon: "shopping-bag",
  },
  {
    id: "faq-shipping",
    question: "شرایط ارسال و هزینه حمل ابزارآلات چگونه است؟",
    answer: `تمامی سفارش‌ها با بسته‌بندی ایمن ظرف ${SHIPPING_CONFIG.estimatedDeliveryLabel} به سراسر کشور ارسال می‌شوند. برای سفارش‌های بالای ${formatPrice(SHIPPING_CONFIG.freeShippingThreshold)} ارسال کاملاً رایگان است و برای سفارش‌های کمتر، هزینه ثابت ${formatPrice(SHIPPING_CONFIG.standardCost)} محاسبه می‌شود.`,
    icon: "truck",
  },
  {
    id: "faq-warranty",
    question: "آیا ابزارآلات عرضه‌شده دارای ضمانت اصالت و گارانتی هستند؟",
    answer:
      "بله، تمامی ابزارهای برقی، شارژی، دستی و تجهیزات اندازه‌گیری فروشگاه ابزار شجاعی با ضمانت اصالت کالا و گارانتی معتبر شرکتی عرضه می‌شوند و پیش از ارسال توسط واحد فنی کنترل سلامت می‌گردند.",
    icon: "shield-check",
  },
  {
    id: "faq-workshop",
    question: "آیا امکان خرید کارگاهی و استفاده از کد تخفیف وجود دارد؟",
    answer:
      "بله، برای تجهیز کارگاه‌ها و خریدهای عمده، تخفیف‌های دوره‌ای و کدهای تخفیف اختصاصی (مانند SHUJAEI10 و ABZAR500) در نظر گرفته شده است که می‌توانید در مرحله تسویه حساب اعمال کنید.",
    icon: "wrench",
  },
  {
    id: "faq-return",
    question: "شرایط بازگشت یا تعویض کالا در صورت مغایرت چیست؟",
    answer:
      "در صورت وجود هرگونه مغایرت فنی یا آسیب فیزیکی هنگام تحویل، تا ۷ روز کاری می‌توانید از طریق پشتیبانی فروشگاه درخواست بررسی و تعویض یا عودت کالا را ثبت کنید.",
    icon: "rotate-ccw",
  },
  {
    id: "faq-tracking",
    question: "چگونه وضعیت سفارش ثبت‌شده خود را پیگیری کنم؟",
    answer:
      "پس از ورود به حساب کاربری و مراجعه به بخش «سفارش‌های من»، می‌توانید تمام مراحل سفارش از ثبت و پرداخت تا آماده‌سازی، ارسال و تحویل را به‌صورت لحظه‌ای مشاهده کنید.",
    icon: "package-check",
  },
] as const;
