import type { ReactNode } from "react";
import { Marquee } from "@/components/shared/Marquee";

interface BrandLogo {
  name: string;
  persianLabel: string;
  mark: ReactNode;
}

const BRAND_LOGOS: readonly BrandLogo[] = [
  {
    name: "RONIX",
    persianLabel: "رونیکس",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <polygon
          points="12,2.5 20.2,7.25 20.2,16.75 12,21.5 3.8,16.75 3.8,7.25"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "BOSCH",
    persianLabel: "بوش",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path
          d="M8.5 7.5v9M15.5 7.5v9M8.5 12h7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "MAKITA",
    persianLabel: "ماکیتا",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M3.5 18L7.5 6h3.2l2.3 6.2L15.3 6h3.2l2 12"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "DeWALT",
    persianLabel: "دیوالت",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M8 9.5h4.5a2.5 2.5 0 010 5H8v-5z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "FORCE",
    persianLabel: "فورس",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.1-3.1a5.5 5.5 0 01-7.4 7.4l-6.3 6.3a2 2 0 11-2.8-2.8l6.3-6.3a5.5 5.5 0 017.4-7.4l-3.3 2.9z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "ARVA",
    persianLabel: "آروا",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "TOSAN",
    persianLabel: "توسن",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M4 6h16M12 6v13"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    name: "HANS",
    persianLabel: "هانز",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M12 3l8 9-8 9-8-9 8-9z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "KENZAX",
    persianLabel: "کنزاکس",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M6 5v14M17 5l-7.5 7L17 19"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "SABA ELECTRIC",
    persianLabel: "صبا الکتریک",
    mark: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M3 12h4l2.5-6 4 12 2.5-6h5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function HeroBrandMarquee() {
  return (
    <div className="hero-anim-marquee absolute inset-x-0 bottom-4 z-20">
      <Marquee
        ariaLabel="برندهای ابزارآلات موجود در فروشگاه شجاعی"
        durationSeconds={38}
        gap="3.25rem"
      >
        {BRAND_LOGOS.map((brand) => (
          <div
            key={brand.name}
            dir="ltr"
            title={brand.persianLabel}
            className="inline-flex shrink-0 items-center gap-2.5 text-white/70 transition-colors duration-200 hover:text-white"
          >
            {brand.mark}
            <span className="text-sm sm:text-[15px] font-extrabold tracking-[0.16em] uppercase whitespace-nowrap">
              {brand.name}
            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
