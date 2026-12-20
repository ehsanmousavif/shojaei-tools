import type { Category } from "@/types/category";

export const CATEGORIES: readonly Category[] = [
  {
    id: "cat-power-tools",
    slug: "power-tools",
    name: "ابزار برقی و شارژی",
    shortName: "ابزار برقی",
    description:
      "دریل‌های چکشی و شارژی، مینی‌فرز، سنگ فرز آهنگری، بتن‌کن و اره‌های صنعتی برای کارگاه‌های حرفه‌ای",
    iconName: "drill",
    image: "/images/products/cordless-drill.png",
    subcategories: [
      {
        id: "sub-drills",
        slug: "drills",
        name: "دریل و پیچ‌گوشتی",
        description: "دریل چکشی، دریل شارژی براشلس و بتن‌کن چهارشیار",
      },
      {
        id: "sub-grinders",
        slug: "grinders",
        name: "فرز و مینی‌فرز",
        description: "مینی‌فرز ۱۱۵ و ۱۲۵ میلی‌متری و سنگ فرز آهنگری صنعتی",
      },
      {
        id: "sub-saws",
        slug: "saws",
        name: "اره برقی و گردبر",
        description: "اره گردبر نجاری، عمودبر و فارسی‌بر صنعتی",
      },
    ],
  },
  {
    id: "cat-hand-tools",
    slug: "hand-tools",
    name: "ابزار دستی صنعتی",
    shortName: "ابزار دستی",
    description:
      "ست آچار و بکس کروم وانادیوم، ترکمتر دقیق، پیچ‌گوشتی‌های عایق و انبرآلات مکانیکی",
    iconName: "wrench",
    image: "/images/products/wrench-set.png",
    subcategories: [
      {
        id: "sub-wrenches",
        slug: "wrenches",
        name: "آچار، بکس و ترکمتر",
        description: "آچار یکسر رینگ، ست بکس جغجغه‌ای و آچار ترکمتر دقیق",
      },
      {
        id: "sub-screwdrivers",
        slug: "screwdrivers-pliers",
        name: "پیچ‌گوشتی و انبرآلات",
        description: "ست پیچ‌گوشتی برق‌کاری عایق ۱۰۰۰ ولت، انبردست و سیم‌چین",
      },
    ],
  },
  {
    id: "cat-measuring-tools",
    slug: "measuring-tools",
    name: "ابزار اندازه‌گیری و لیزری",
    shortName: "اندازه‌گیری",
    description:
      "تراز لیزری ۳۶۰ درجه سبز، متر لیزری، مولتی‌متر کلمپی دیجیتال و تجهیزات دقیق کارگاهی",
    iconName: "ruler",
    image: "/images/products/laser-level.png",
    subcategories: [
      {
        id: "sub-laser",
        slug: "laser-levels",
        name: "تراز و متر لیزری",
        description: "تراز لیزری نور سبز و متر لیزری با دقت میلی‌متری",
      },
      {
        id: "sub-meters",
        slug: "precision-meters",
        name: "مولتی‌متر و ابزار دقیق",
        description: "مولتی‌متر صنعتی True-RMS، کلمپ‌متر و کولیس دیجیتال",
      },
    ],
  },
  {
    id: "cat-welding",
    slug: "welding-cutting",
    name: "جوشکاری و برش",
    shortName: "جوشکاری",
    description:
      "اینورترهای جوشکاری IGBT دیجیتال، کابل و انبر جوش و ملزومات برشکاری فلزات",
    iconName: "flame",
    image: "/images/products/welding-inverter.png",
    subcategories: [
      {
        id: "sub-inverters",
        slug: "welding-inverters",
        name: "اینورتر جوشکاری",
        description: "دستگاه جوش تک‌فاز و صنعتی ۲۰۰ تا ۲۵۰ آمپر با فناوری IGBT",
      },
      {
        id: "sub-welding-acc",
        slug: "welding-accessories",
        name: "لوازم جانبی جوشکاری",
        description: "انبر جوش، ماسک اتوماتیک و الکترودهای صنعتی",
      },
    ],
  },
  {
    id: "cat-workshop-safety",
    slug: "workshop-safety",
    name: "تجهیزات کارگاهی و ایمنی",
    shortName: "کارگاه و ایمنی",
    description:
      "جعبه ابزارهای فلزی و پلیمری ضدضربه، کلاه ایمنی مهندسی، عینک و دستکش مقاوم برش",
    iconName: "hard-hat",
    image: "/images/products/toolbox.png",
    subcategories: [
      {
        id: "sub-toolboxes",
        slug: "toolboxes",
        name: "جعبه ابزار و نظم‌دهنده",
        description: "جعبه ابزار طبقاتی فلزی و کیف برزنتی کارگاهی",
      },
      {
        id: "sub-safety",
        slug: "safety-gear",
        name: "تجهیزات ایمنی فردی",
        description: "کلاه ایمنی صنعتی، عینک ضدبخار و دستکش ضدبرش",
      },
    ],
  },
  {
    id: "cat-pneumatic",
    slug: "pneumatic-tools",
    name: "ابزار بادی و کمپرسور",
    shortName: "ابزار بادی",
    description:
      "کمپرسورهای هوای سایلنت بدون روغن، بکس بادی صنعتی، پیستوله و اتصالات پنوماتیک",
    iconName: "wind",
    image: "/images/products/air-compressor.svg",
    subcategories: [
      {
        id: "sub-compressors",
        slug: "compressors",
        name: "کمپرسور هوا",
        description: "کمپرسور باد سایلنت ۲۵ و ۵۰ لیتری و کمپرسور تسمه‌ای",
      },
      {
        id: "sub-air-tools",
        slug: "air-tools",
        name: "بکس و ابزار پنوماتیک",
        description: "بکس بادی ۱/۲ اینچ دوقلو، میخکوب و منگنه‌کوب بادی",
      },
    ],
  },
] as const;

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getSubcategoryName(
  categorySlug: string,
  subcategorySlug: string
): string | undefined {
  const category = getCategoryBySlug(categorySlug);
  return category?.subcategories.find((sub) => sub.slug === subcategorySlug)
    ?.name;
}
