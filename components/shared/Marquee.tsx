import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface MarqueeProps {
  children: ReactNode;
  className?: string;
  durationSeconds?: number;
  gap?: string;
  pauseOnHover?: boolean;
  reverse?: boolean;
  ariaLabel?: string;
}

/**
 * Seamless infinite horizontal marquee using pure CSS transforms.
 * Uses an explicit LTR track so `-50%` translation loops identically on RTL pages.
 */
export function Marquee({
  children,
  className,
  durationSeconds = 34,
  gap,
  pauseOnHover = true,
  reverse = false,
  ariaLabel,
}: MarqueeProps) {
  const style = {
    "--marquee-duration": `${durationSeconds}s`,
    ...(gap ? { "--marquee-gap": gap } : {}),
  } as CSSProperties;

  return (
    <div
      dir="ltr"
      aria-label={ariaLabel}
      data-pause-on-hover={pauseOnHover ? "true" : undefined}
      data-reverse={reverse ? "true" : undefined}
      className={cn("marquee w-full select-none", className)}
      style={style}
    >
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
