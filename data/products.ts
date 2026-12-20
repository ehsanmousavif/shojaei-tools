import type { Product } from "@/types/product";

export const PRODUCTS: readonly Product[] = [
  {
    id: "prod-drill-18v",
    slug: "brushless-cordless-hammer-drill-18v-sh50",
    sku: "SH-DR-1850",
    name: "دریل پیچ‌گوشتی چکشی شارژی براشلس ۱۸ ولت مدل PRO-18V",
    brand: "رونیکس",
    shortDescription:
      "موتور براشلس پرقدرت با گشتاور ۵۵ نیوتن‌متر، سه‌نظام فلزی ۱۳ میلی‌متری و دو باتری لیتیومی ۲ آمپرساعت",
    description:
      "دریل پیچ‌گوشتی چکشی شارژی براشلس PRO-18V برای کاربری مداوم در کارگاه‌های فنی، نصابی کابینت، برق‌کاری و پروژه‌های ساختمانی طراحی شده است. موتور بدون ذغال (Brushless) ضمن افزایش طول عمر دستگاه، مصرف باتری را به شکل محسوسی کاهش می‌دهد. گیربکس دو سرعته تمام‌فلزی، کلید تغییر جهت چرخش، چراغ LED کار در محیط‌های کم‌نور و کیف حمل ضدضربه همراه دستگاه ارائه می‌شود.",
    categorySlug: "power-tools",
    subcategorySlug: "drills",
    price: 7_450_000,
    discountedPrice: 6_290_000,
    stockQuantity: 18,
    salesUnit: "دستگاه",
    image: "/images/products/cordless-drill.png",
    gallery: [
      {
        id: "g-drill-1",
        src: "/images/products/cordless-drill.png",
        alt: "دریل پیچ‌گوشتی چکشی شارژی براشلس ۱۸ ولت - نمای اصلی",
        caption: "نمای سه‌رخ دستگاه همراه با باتری لیتیومی",
      },
      {
        id: "g-drill-2",
        src: "/images/products/rotary-hammer.png",
        alt: "مقایسه ابعاد دریل با بتن‌کن صنعتی",
        caption: "بدنه ارگونومیک با روکش ضدلغزش صنعتی",
      },
      {
        id: "g-drill-3",
        src: "/images/products/toolbox.png",
        alt: "کیف و تجهیزات کارگاهی همراه",
        caption: "سازگار با جعبه ابزارهای ماژولار کارگاهی",
      },
    ],
    hasVideo: true,
    videoTitle: "بررسی فنی و تست گشتاور دریل براشلس PRO-18V روی فولاد و بتن",
    videoDuration: "۰۲:۴۵",
    specifications: [
      { label: "ولتاژ باتری", value: "18V Li-Ion", ltr: true },
      { label: "حداکثر گشتاور", value: "۵۵ نیوتن‌متر" },
      { label: "ظرفیت سه‌نظام", value: "۱۳ میلی‌متر تمام‌فلزی" },
      { label: "سرعت در حالت بی‌باری", value: "0–500 / 0–1850 RPM", ltr: true },
      { label: "وزن دستگاه (با باتری)", value: "۱.۵۵ کیلوگرم" },
      { label: "گارانتی اصالت", value: "۱۲ ماه گارانتی شرکتی شجاعی" },
    ],
    isFeatured: true,
    isPopular: true,
    isSpecialOffer: true,
    popularityScore: 98,
    createdAt: "2026-11-18",
  },
  {
    id: "prod-angle-grinder-125",
    slug: "industrial-angle-grinder-125mm-1200w",
    sku: "SH-AG-1250",
    name: "مینی‌فرز صنعتی دیمردار ۱۲۵ میلی‌متر ۱۲۰۰ وات مدل GWS-125",
    brand: "بوش",
    shortDescription:
      "موتور ۱۲۰۰ وات با سیستم خنک‌کننده مستقیم، کنترل سرعت ۶ مرحله‌ای و محافظ ضدپراکندگی جرقه",
    description:
      "مینی‌فرز صنعتی ۱۲۵ میلی‌متری GWS-125 انتخابی مطمئن برای برشکاری پروفیل، سنگ‌زنی جوش و پرداخت سطوح فلزی است. سیستم شروع نرم (Soft Start) و محافظ در برابر راه‌اندازی مجدد پس از قطع برق، ایمنی کاربر را در محیط کارگاهی به حداکثر می‌رساند.",
    categorySlug: "power-tools",
    subcategorySlug: "grinders",
    price: 5_200_000,
    discountedPrice: 4_680_000,
    stockQuantity: 12,
    salesUnit: "دستگاه",
    image: "/images/products/angle-grinder.png",
    gallery: [
      {
        id: "g-ag-1",
        src: "/images/products/angle-grinder.png",
        alt: "مینی‌فرز صنعتی ۱۲۵ میلی‌متر ۱۲۰۰ وات",
        caption: "نمای کامل مینی‌فرز با حفاظ ایمنی سریع‌نصب",
      },
      {
        id: "g-ag-2",
        src: "/images/products/safety-kit.png",
        alt: "تجهیزات ایمنی پیشنهادی کار با فرز",
        caption: "استفاده همراه با عینک و دستکش ایمنی توصیه می‌شود",
      },
    ],
    hasVideo: true,
    videoTitle: "نحوه تعویض سریع صفحه و تست کنترل سرعت مینی‌فرز ۱۲۰۰ وات",
    videoDuration: "۰۱:۵۰",
    specifications: [
      { label: "توان ورودی", value: "۱۲۰۰ وات" },
      { label: "قطر صفحه", value: "۱۲۵ میلی‌متر" },
      { label: "سرعت گردش آزاد", value: "2800–11000 RPM", ltr: true },
      { label: "رزوه محور", value: "M14", ltr: true },
      { label: "وزن خالص", value: "۲.۳ کیلوگرم" },
    ],
    isFeatured: true,
    isPopular: true,
    isSpecialOffer: true,
    popularityScore: 95,
    createdAt: "2026-11-12",
  },
  {
    id: "prod-rotary-hammer-26",
    slug: "sds-plus-rotary-hammer-drill-26mm-900w",
    sku: "SH-RH-2690",
    name: "بتن‌کن چهارشیار ۲۶ میلی‌متر ۹۰۰ وات سه‌حالته مدل HD-26",
    brand: "ماکیتا",
    shortDescription:
      "قدرت ضربه ۳.۲ ژول، کلاچ ایمنی مکانیکی، قابلیت سوراخ‌کاری چکشی و تخریب سبک بتن",
    description:
      "بتن‌کن صنعتی HD-26 با ابزارگیر SDS-Plus و مکانیزم پنوماتیک پرقدرت، عملکردی روان و کم‌لرزش در حفاری بتن مسلح، آجر و سنگ ارائه می‌دهد. دسته جانبی ۳۶۰ درجه با عمق‌سنج فلزی امکان کنترل دقیق در عملیات نصب و تاسیسات را فراهم می‌کند.",
    categorySlug: "power-tools",
    subcategorySlug: "drills",
    price: 8_900_000,
    stockQuantity: 7,
    salesUnit: "دستگاه",
    image: "/images/products/rotary-hammer.png",
    gallery: [
      {
        id: "g-rh-1",
        src: "/images/products/rotary-hammer.png",
        alt: "بتن‌کن چهارشیار ۲۶ میلی‌متر ۹۰۰ وات",
      },
      {
        id: "g-rh-2",
        src: "/images/products/cordless-drill.png",
        alt: "خانواده ابزار سوراخ‌کاری صنعتی",
      },
    ],
    specifications: [
      { label: "توان موتور", value: "۹۰۰ وات" },
      { label: "انرژی هر ضربه", value: "۳.۲ ژول" },
      { label: "ابزارگیر", value: "SDS-Plus", ltr: true },
      { label: "حداکثر قطر در بتن", value: "۲۶ میلی‌متر" },
      { label: "وزن", value: "۳.۱ کیلوگرم" },
    ],
    isFeatured: true,
    isPopular: true,
    popularityScore: 91,
    createdAt: "2026-10-29",
  },
  {
    id: "prod-circular-saw-185",
    slug: "precision-circular-saw-185mm-1600w",
    sku: "SH-CS-1850",
    name: "اره گردبر صنعتی ۱۸۵ میلی‌متر ۱۶۰۰ وات با کفی فولادی",
    brand: "دیوالت",
    shortDescription:
      "برش دقیق چوب و MDF تا عمق ۶۵ میلی‌متر، قابلیت برش فارسی تا ۴۵ درجه و تیغه کارباید ۲۴ دندانه",
    description:
      "اره گردبر ۱۶۰۰ وات برای کارگاه‌های نجاری و اجرای سقف و قالب‌بندی طراحی شده است. کفی مقاوم و مدرج با تنظیم سریع عمق و زاویه برش، خروجی مکنده گردوغبار و حفاظ متحرک آلومینیومی کارایی و ایمنی بالایی را تضمین می‌کنند.",
    categorySlug: "power-tools",
    subcategorySlug: "saws",
    price: 7_850_000,
    discountedPrice: 7_150_000,
    stockQuantity: 3,
    salesUnit: "دستگاه",
    image: "/images/products/circular-saw.png",
    gallery: [
      {
        id: "g-cs-1",
        src: "/images/products/circular-saw.png",
        alt: "اره گردبر صنعتی ۱۸۵ میلی‌متر ۱۶۰۰ وات",
      },
    ],
    specifications: [
      { label: "توان موتور", value: "۱۶۰۰ وات" },
      { label: "قطر تیغه", value: "۱۸۵ میلی‌متر" },
      { label: "حداکثر عمق برش ۹۰ درجه", value: "۶۵ میلی‌متر" },
      { label: "سرعت بی‌باری", value: "5200 RPM", ltr: true },
    ],
    isNewArrival: true,
    popularityScore: 82,
    createdAt: "2026-12-08",
  },
  {
    id: "prod-wrench-set-94",
    slug: "chrome-vanadium-socket-wrench-set-94pcs",
    sku: "SH-HT-9400",
    name: "ست آچار بکس و جغجغه ۹۴ پارچه کروم وانادیوم صنعتی",
    brand: "فورس",
    shortDescription:
      "درایو ۱/۲ و ۱/۴ اینچ با روکش کروم مات ضدزنگ، جغجغه ۷۲ دندانه و جعبه حمل فشرده",
    description:
      "مجموعه ۹۴ پارچه بکس و آچار فورس از فولاد سخت‌کاری‌شده کروم وانادیوم (Cr-V) تولید شده و مناسب تعمیرگاه‌های خودرو، واحدهای نگهداری و تعمیرات کارخانجات و تاسیسات صنعتی است. تمامی بکس‌ها، رابط‌ها، لقلقه‌ها و سرپیچ‌گوشتی‌ها در جایگاه دقیق و قفل‌دار قرار گرفته‌اند.",
    categorySlug: "hand-tools",
    subcategorySlug: "wrenches",
    price: 6_800_000,
    discountedPrice: 5_950_000,
    stockQuantity: 14,
    salesUnit: "ست کامل",
    image: "/images/products/wrench-set.png",
    gallery: [
      {
        id: "g-ws-1",
        src: "/images/products/wrench-set.png",
        alt: "ست آچار بکس ۹۴ پارچه کروم وانادیوم",
      },
      {
        id: "g-ws-2",
        src: "/images/products/torque-wrench.png",
        alt: "مکمل پیشنهادی: آچار ترکمتر دقیق",
      },
    ],
    hasVideo: true,
    videoTitle: "بازگشایی و معرفی کامل اقلام ست ۹۴ پارچه کروم وانادیوم",
    videoDuration: "۰۳:۱۰",
    specifications: [
      { label: "تعداد اقلام", value: "۹۴ قطعه" },
      { label: "آلیاژ بدنه", value: "Chrome-Vanadium (Cr-V)", ltr: true },
      { label: "سایز درایو", value: "۱/۲ و ۱/۴ اینچ" },
      { label: "مکانیزم جغجغه", value: "۷۲ دندانه ضامن‌دار" },
    ],
    isFeatured: true,
    isPopular: true,
    isSpecialOffer: true,
    popularityScore: 96,
    createdAt: "2026-11-22",
  },
  {
    id: "prod-torque-wrench-210",
    slug: "micrometer-click-torque-wrench-28-210nm",
    sku: "SH-HT-210T",
    name: "آچار ترکمتر تقه‌ای درایو ۱/۲ اینچ بازه ۲۸ تا ۲۱۰ نیوتن‌متر",
    brand: "هانز",
    shortDescription:
      "دقت کالیبراسیون ±۴ درصد با گواهی تست کارخانه، قفل تنظیم سریع گشتاور و دسته آجدار ضدلغزش",
    description:
      "آچار ترکمتر صنعتی ۲۸ تا ۲۱۰ نیوتن‌متر ابزاری حیاتی برای بستن دقیق پیچ‌های سرسیلندر، فلنج‌های صنعتی و سازه‌های فلزی است. هنگام رسیدن به گشتاور تنظیم‌شده، مکانیزم مکانیکی با صدای کلیک واضح و لرزش محسوس به تکنسین هشدار می‌دهد.",
    categorySlug: "hand-tools",
    subcategorySlug: "wrenches",
    price: 4_350_000,
    stockQuantity: 9,
    salesUnit: "عدد",
    image: "/images/products/torque-wrench.png",
    gallery: [
      {
        id: "g-tw-1",
        src: "/images/products/torque-wrench.png",
        alt: "آچار ترکمتر تقه‌ای ۱/۲ اینچ",
      },
    ],
    specifications: [
      { label: "بازه گشتاور", value: "28–210 Nm", ltr: true },
      { label: "دقت اندازه‌گیری", value: "±4%", ltr: true },
      { label: "سایز درایو", value: "۱/۲ اینچ" },
      { label: "طول کلی", value: "۴۶۵ میلی‌متر" },
    ],
    isNewArrival: true,
    popularityScore: 84,
    createdAt: "2026-12-10",
  },
  {
    id: "prod-screwdriver-pliers-vde",
    slug: "vde-insulated-screwdriver-pliers-set-12pcs",
    sku: "SH-HT-1000V",
    name: "ست ۱۲ عددی پیچ‌گوشتی و انبرآلات برق‌کاری عایق ۱۰۰۰ ولت VDE",
    brand: "توسن",
    shortDescription:
      "تست‌شده مطابق استاندارد IEC 60900، سر آهنربایی فولاد S2 و دسته دوکامپوننت ضدلغزش",
    description:
      "مجموعه تخصصی برق‌کاری صنعتی شامل ۷ عدد پیچ‌گوشتی دوسو و چهارسو عایق، انبردست، سیم‌چین، دم‌باریک، لخت‌کن سیم و فازمتر دیجیتال. تمامی ابزارها دارای عایق ایمن تا ۱۰۰۰ ولت جهت کار در تابلوهای برق و تاسیسات الکتریکی هستند.",
    categorySlug: "hand-tools",
    subcategorySlug: "screwdrivers-pliers",
    price: 2_650_000,
    discountedPrice: 2_290_000,
    stockQuantity: 22,
    salesUnit: "ست کامل",
    image: "/images/products/screwdriver-set.png",
    gallery: [
      {
        id: "g-sp-1",
        src: "/images/products/screwdriver-set.png",
        alt: "ست پیچ‌گوشتی و انبرآلات عایق ۱۰۰۰ ولت",
      },
    ],
    specifications: [
      { label: "استاندارد عایق", value: "VDE 1000V / IEC 60900", ltr: true },
      { label: "جنس تیغه", value: "فولاد S2 سخت‌کاری‌شده" },
      { label: "تعداد اقلام", value: "۱۲ عدد" },
    ],
    isPopular: true,
    isSpecialOffer: true,
    popularityScore: 89,
    createdAt: "2026-11-05",
  },
  {
    id: "prod-laser-level-360",
    slug: "green-laser-level-360-3d-12-lines",
    sku: "SH-MS-360G",
    name: "تراز لیزری ۳۶۰ درجه ۱۲ خط نور سبز مدل GL-360 Pro",
    brand: "آروا",
    shortDescription:
      "پرتو سبز پرنور اوسرام با برد ۳۰ متر، خودترازی اتوماتیک، بدنه مقاوم IP54 و پایه مگنتی",
    description:
      "تراز لیزری ۱۲ خط سه‌بعدی GL-360 Pro با سه صفحه لیزر ۳۶۰ درجه افقی و عمودی، تمامی نیازهای کاشی‌کاری، نصب سقف کاذب، پارتیشن‌بندی و ترازبندی تاسیسات را با دقت ۰.۲ میلی‌متر در متر پوشش می‌دهد. همراه با باتری لیتیومی قابل شارژ و ریموت کنترل.",
    categorySlug: "measuring-tools",
    subcategorySlug: "laser-levels",
    price: 6_400_000,
    discountedPrice: 5_690_000,
    stockQuantity: 6,
    salesUnit: "دستگاه",
    image: "/images/products/laser-level.png",
    gallery: [
      {
        id: "g-ll-1",
        src: "/images/products/laser-level.png",
        alt: "تراز لیزری ۳۶۰ درجه ۱۲ خط نور سبز",
      },
    ],
    hasVideo: true,
    videoTitle: "تست روشنایی خط لیزر سبز در فضای روشن و عملکرد خودترازی",
    videoDuration: "۰۲:۱۵",
    specifications: [
      { label: "نوع پرتو", value: "لیزر سبز ۵۱۵ نانومتر (کلاس ۲)" },
      { label: "دقت تراز", value: "±0.2 mm/m", ltr: true },
      { label: "برد کاری", value: "۳۰ متر (۵۰ متر با گیرنده)" },
      { label: "درجه حفاظت", value: "IP54", ltr: true },
    ],
    isFeatured: true,
    isNewArrival: true,
    isSpecialOffer: true,
    popularityScore: 93,
    createdAt: "2026-12-12",
  },
  {
    id: "prod-multimeter-clamp",
    slug: "digital-true-rms-clamp-multimeter-600a",
    sku: "SH-MS-600M",
    name: "مولتی‌متر کلمپی دیجیتال صنعتی True-RMS تا ۶۰۰ آمپر",
    brand: "یونیتی",
    shortDescription:
      "اندازه‌گیری جریان AC/DC بدون قطع مدار، تشخیص ولتاژ غیرتماسی NCV و نمایشگر با نور پس‌زمینه",
    description:
      "مولتی‌متر کلمپی صنعتی با دقت True-RMS جهت عیب‌یابی موتورهای سه‌فاز، تابلوهای صنعتی و سیستم‌های تهویه مطبوع طراحی شده است. بدنه ضدضربه با استاندارد ایمنی CAT III 600V و پراب‌های سیلیکونی مقاوم در برابر حرارت همراه دستگاه ارائه می‌شود.",
    categorySlug: "measuring-tools",
    subcategorySlug: "precision-meters",
    price: 3_480_000,
    stockQuantity: 11,
    salesUnit: "دستگاه",
    image: "/images/products/multimeter.png",
    gallery: [
      {
        id: "g-mm-1",
        src: "/images/products/multimeter.png",
        alt: "مولتی‌متر کلمپی دیجیتال True-RMS",
      },
    ],
    specifications: [
      { label: "حداکثر جریان", value: "600A AC/DC", ltr: true },
      { label: "استاندارد ایمنی", value: "CAT III 600V", ltr: true },
      { label: "تکنولوژی سنجش", value: "True-RMS", ltr: true },
      { label: "تشخیص ولتاژ بدون تماس", value: "دارد (NCV)" },
    ],
    isNewArrival: true,
    popularityScore: 80,
    createdAt: "2026-12-03",
  },
  {
    id: "prod-welding-inverter-200",
    slug: "igbt-digital-welding-inverter-200a",
    sku: "SH-WL-200I",
    name: "اینورتر جوشکاری ۲۰۰ آمپر دیجیتال IGBT با کابل و انبر کامل",
    brand: "صبا الکتریک",
    shortDescription:
      "مناسب جوشکاری مداوم با الکترود ۲.۵ و ۳.۲ و مقطعی ۴، فناوری Anti-Stick و Hot Start",
    description:
      "دستگاه جوش اینورتر ۲۰۰ آمپر IGBT با چرخه کاری ۶۰ درصد و بردهای محافظت‌شده در برابر نوسان برق، گزینه‌ای مطمئن برای آهنگری، اسکلت‌سازی سبک و کارهای نصابی است. وزن کم، نمایشگر دیجیتال آمپر و کابل‌های تمام‌مس استاندارد استفاده روزمره را بسیار ساده می‌کند.",
    categorySlug: "welding-cutting",
    subcategorySlug: "welding-inverters",
    price: 9_600_000,
    discountedPrice: 8_750_000,
    stockQuantity: 8,
    salesUnit: "دستگاه",
    image: "/images/products/welding-inverter.png",
    gallery: [
      {
        id: "g-wl-1",
        src: "/images/products/welding-inverter.png",
        alt: "اینورتر جوشکاری ۲۰۰ آمپر دیجیتال IGBT",
      },
      {
        id: "g-wl-2",
        src: "/images/products/safety-kit.png",
        alt: "لوازم ایمنی توصیه‌شده جوشکاری",
      },
    ],
    hasVideo: true,
    videoTitle: "تست پایداری قوس اینورتر ۲۰۰ آمپر با الکترود ۳.۲ و ۴",
    videoDuration: "۰۳:۳۰",
    specifications: [
      { label: "جریان خروجی", value: "20–200 A", ltr: true },
      { label: "چرخه کاری (Duty Cycle)", value: "۶۰٪ در ۲۰۰ آمپر" },
      { label: "فناوری", value: "IGBT تک‌فاز ۲۲۰ ولت" },
      { label: "الکترود قابل استفاده", value: "۲.۵، ۳.۲ و ۴ میلی‌متر" },
      { label: "وزن دستگاه", value: "۵.۴ کیلوگرم" },
    ],
    isFeatured: true,
    isPopular: true,
    isSpecialOffer: true,
    popularityScore: 94,
    createdAt: "2026-11-26",
  },
  {
    id: "prod-welding-inverter-250-oos",
    slug: "heavy-duty-welding-inverter-250a-industrial",
    sku: "SH-WL-250X",
    name: "اینورتر جوشکاری سنگین ۲۵۰ آمپر سه‌برد صنعتی مدل ARC-250",
    brand: "گام الکتریک",
    shortDescription:
      "طراحی ویژه پروژه‌های سنگین، چرخه کاری بالا و سیستم خنک‌کننده دوبل برای کارکرد مداوم",
    description:
      "اینورتر جوشکاری صنعتی ARC-250 با معماری سه‌برد و توان خروجی واقعی ۲۵۰ آمپر جهت جوشکاری مداوم با الکترود ۴ و ۵ در محیط‌های کارخانه‌ای ساخته شده است.",
    categorySlug: "welding-cutting",
    subcategorySlug: "welding-inverters",
    price: 15_400_000,
    stockQuantity: 0,
    salesUnit: "دستگاه",
    image: "/images/products/welding-inverter.png",
    gallery: [
      {
        id: "g-wl250-1",
        src: "/images/products/welding-inverter.png",
        alt: "اینورتر جوشکاری ۲۵۰ آمپر سه‌برد",
      },
    ],
    specifications: [
      { label: "جریان خروجی", value: "30–250 A", ltr: true },
      { label: "ساختار داخلی", value: "سه‌برد IGBT صنعتی" },
      { label: "وزن", value: "۹.۲ کیلوگرم" },
    ],
    popularityScore: 76,
    createdAt: "2026-10-15",
  },
  {
    id: "prod-cantilever-toolbox",
    slug: "heavy-duty-cantilever-metal-toolbox-22inch",
    sku: "SH-WS-22TB",
    name: "جعبه ابزار طبقاتی ۲۲ اینچ فلزی-پلیمری با قفل فولادی",
    brand: "کنزاکس",
    shortDescription:
      "بدنه مقاوم در برابر ضربه، ۵ محفظه بازشو با دسترسی هم‌زمان و تحمل وزن تا ۳۵ کیلوگرم",
    description:
      "جعبه ابزار طبقاتی ۲۲ اینچ با ساختار تقویت‌شده، قفل‌های تمام‌فلزی ضدزنگ و دسته آلومینیومی روکش‌دار برای نگهداری منظم ابزار دستی، بکس‌ها و یراق‌آلات در خودروی سرویس و کارگاه طراحی شده است.",
    categorySlug: "workshop-safety",
    subcategorySlug: "toolboxes",
    price: 2_380_000,
    discountedPrice: 2_090_000,
    stockQuantity: 15,
    salesUnit: "عدد",
    image: "/images/products/toolbox.png",
    gallery: [
      {
        id: "g-tb-1",
        src: "/images/products/toolbox.png",
        alt: "جعبه ابزار طبقاتی ۲۲ اینچ",
      },
    ],
    specifications: [
      { label: "ابعاد", value: "۵۶ × ۲۸ × ۲۶ سانتی‌متر" },
      { label: "حداکثر تحمل بار", value: "۳۵ کیلوگرم" },
      { label: "جنس قفل‌ها", value: "فولاد گالوانیزه" },
      { label: "تعداد طبقات", value: "۳ طبقه بازشو" },
    ],
    isPopular: true,
    isNewArrival: true,
    popularityScore: 86,
    createdAt: "2026-12-01",
  },
  {
    id: "prod-safety-kit-pro",
    slug: "industrial-ppe-safety-kit-helmet-goggles-gloves",
    sku: "SH-WS-PPE3",
    name: "پکیج ایمنی کارگاهی ۳ تکه (کلاه مهندسی، عینک ضدبخار و دستکش ضدبرش)",
    brand: "ایمن‌تجهیز",
    shortDescription:
      "کلاه ایمنی ABS با یراق ۶ نقطه، عینک پلی‌کربنات ضدخش و دستکش سطح برش ۵ مناسب کارگاه‌های فلزی",
    description:
      "مجموعه کامل تجهیزات حفاظت فردی برای تکنسین‌ها، مهندسان کارگاه و اپراتورهای دستگاه‌های برش و فرز. تمامی اقلام مطابق استانداردهای ایمنی صنعتی EN397 و EN388 انتخاب شده‌اند.",
    categorySlug: "workshop-safety",
    subcategorySlug: "safety-gear",
    price: 1_450_000,
    stockQuantity: 28,
    salesUnit: "پکیج",
    image: "/images/products/safety-kit.png",
    gallery: [
      {
        id: "g-sk-1",
        src: "/images/products/safety-kit.png",
        alt: "پکیج ایمنی کارگاهی ۳ تکه",
      },
    ],
    specifications: [
      { label: "جنس کلاه", value: "پلیمر ABS با دریچه تهویه" },
      { label: "لنز عینک", value: "پلی‌کربنات ضدبخار و UV" },
      { label: "مقاومت دستکش", value: "Cut Level 5", ltr: true },
    ],
    isNewArrival: true,
    popularityScore: 79,
    createdAt: "2026-12-14",
  },
  {
    id: "prod-air-compressor-50l",
    slug: "silent-oil-free-air-compressor-50l",
    sku: "SH-PN-50SL",
    name: "کمپرسور هوا ۵۰ لیتری سایلنت بدون روغن (Oil-Free) دو موتور",
    brand: "رونیکس",
    shortDescription:
      "صدای بسیار کم ۵۸ دسی‌بل، پرشدن سریع مخزن در کمتر از ۹۰ ثانیه، دو گیج فشار و شیر تخلیه رطوبت",
    description:
      "کمپرسور باد ۵۰ لیتری سایلنت دو موتور بدون نیاز به روغن‌کاری، هوای تمیز و بدون ذرات روغن تولید می‌کند و برای کارگاه‌های نجاری، رنگ‌کاری دقیق، کلینیک‌ها و محیط‌های شهری با محدودیت صدا ایده‌آل است.",
    categorySlug: "pneumatic-tools",
    subcategorySlug: "compressors",
    price: 13_800_000,
    discountedPrice: 12_450_000,
    stockQuantity: 4,
    salesUnit: "دستگاه",
    image: "/images/products/air-compressor.svg",
    gallery: [
      {
        id: "g-ac-1",
        src: "/images/products/air-compressor.svg",
        alt: "کمپرسور هوا ۵۰ لیتری سایلنت بدون روغن",
      },
      {
        id: "g-ac-2",
        src: "/images/products/impact-wrench.svg",
        alt: "سازگار با ابزارهای پنوماتیک کارگاهی",
      },
    ],
    specifications: [
      { label: "حجم مخزن", value: "۵۰ لیتر" },
      { label: "حداکثر فشار", value: "۸ بار" },
      { label: "سطح صدا", value: "۵۸ دسی‌بل (سایلنت)" },
      { label: "توان مجموع موتورها", value: "۱۵۰۰ وات (۲ اسب بخار)" },
    ],
    isFeatured: true,
    isSpecialOffer: true,
    popularityScore: 90,
    createdAt: "2026-11-30",
  },
  {
    id: "prod-impact-wrench-half",
    slug: "pneumatic-air-impact-wrench-half-inch-twin-hammer",
    sku: "SH-PN-1200",
    name: "بکس بادی ۱/۲ اینچ دوقلو با گشتاور ۱۱۰۰ نیوتن‌متر",
    brand: "سوماک",
    shortDescription:
      "مکانیزم ضربه‌ای Twin Hammer، بدنه سبک کامپوزیت و آلومینیوم، تنظیم گشتاور در ۳ وضعیت",
    description:
      "بکس بادی صنعتی ۱/۲ اینچ با گشتاور آزادسازی ۱۱۰۰ نیوتن‌متر ویژه تعمیرگاه‌های خودرو، آپاراتی‌ها و خطوط مونتاژ صنعتی. طراحی متعادل بدنه مانع خستگی دست در استفاده طولانی‌مدت می‌شود.",
    categorySlug: "pneumatic-tools",
    subcategorySlug: "air-tools",
    price: 5_900_000,
    stockQuantity: 10,
    salesUnit: "دستگاه",
    image: "/images/products/impact-wrench.svg",
    gallery: [
      {
        id: "g-iw-1",
        src: "/images/products/impact-wrench.svg",
        alt: "بکس بادی ۱/۲ اینچ دوقلو",
      },
    ],
    specifications: [
      { label: "سایز درایو", value: "۱/۲ اینچ" },
      { label: "حداکثر گشتاور", value: "۱۱۰۰ نیوتن‌متر" },
      { label: "فشار هوای مورد نیاز", value: "۶.۳ بار (90 PSI)" },
      { label: "وزن", value: "۲.۱ کیلوگرم" },
    ],
    isPopular: true,
    popularityScore: 87,
    createdAt: "2026-11-08",
  },
  {
    id: "prod-grinder-230-oos",
    slug: "heavy-angle-grinder-230mm-2400w",
    sku: "SH-AG-2300",
    name: "سنگ فرز آهنگری ۲۳۰ میلی‌متر ۲۴۰۰ وات دسته گردان",
    brand: "ماکیتا",
    shortDescription:
      "موتور ۲۴۰۰ وات سیم‌پیچ تمام‌مس، دسته عقب چرخان ۱۸۰ درجه و سیستم استارت نرم صنعتی",
    description:
      "سنگ فرز بزرگ ۲۳۰ میلی‌متری جهت برش تیرآهن، ورق‌های ضخیم و عملیات سنگین کارگاهی طراحی شده است. در حال حاضر این مدل در انبار ناموجود بوده و به‌زودی شارژ خواهد شد.",
    categorySlug: "power-tools",
    subcategorySlug: "grinders",
    price: 9_250_000,
    stockQuantity: 0,
    salesUnit: "دستگاه",
    image: "/images/products/angle-grinder.png",
    gallery: [
      {
        id: "g-ag230-1",
        src: "/images/products/angle-grinder.png",
        alt: "سنگ فرز آهنگری ۲۳۰ میلی‌متر ۲۴۰۰ وات",
      },
    ],
    specifications: [
      { label: "توان موتور", value: "۲۴۰۰ وات" },
      { label: "قطر صفحه", value: "۲۳۰ میلی‌متر" },
      { label: "سرعت بی‌باری", value: "6600 RPM", ltr: true },
    ],
    popularityScore: 74,
    createdAt: "2026-10-20",
  },
] as const;

export const PRODUCTS_BY_ID: ReadonlyMap<string, Product> = new Map(
  PRODUCTS.map((product) => [product.id, product])
);

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categorySlug === product.categorySlug
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const fallback = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categorySlug !== product.categorySlug
  );
  return [...sameCategory, ...fallback].slice(0, limit);
}

export function getAllBrands(): string[] {
  return Array.from(new Set(PRODUCTS.map((product) => product.brand)));
}
