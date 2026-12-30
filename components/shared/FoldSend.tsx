"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import "./FoldSend.css";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FOLDS: readonly [string, string, string][] = [
  [
    "M4 12 Q2 11 4 10.4 L26 3.8 Q29 3 28 6 L21 28 Q20.4 30 19.3 28 L14 18 Q13.8 17.5 13.2 17.2 Z",
    "M4 11 Q2 10 4 10 L28 9 Q30 9 28 11 L9 23 Q7 24 8 22 L12 16 Q12.5 15 11 14.5 Z",
    "M4 9 Q2 7 5 7.4 L29 11 Q31 11.4 29 13 L9 27 Q7 28 8 26 L11 16 Q11.2 15.4 10.5 15 Z",
  ],
  ["M14 18 L27.5 4.5", "M12 15 L28 10", "M11 15.5 L29 12"],
  [
    "M14 18 L14 18 L14 18",
    "M12 15 L9 22 L15 18",
    "M11 15.5 L16 22 L17 14.5",
  ],
];

type FoldSendStage = "ready" | "fold" | "wait" | "fly" | "done" | "error";

export interface FoldSendProps {
  onBeforeSend?: () => boolean;
  onSend?: () => void | Promise<void>;
  onSuccess?: () => void;
  onReset?: () => void;
  onError?: (error: unknown) => void;
  idleIcon?: ReactNode;
  label?: string;
  pendingLabel?: string;
  successLabel?: string;
  retryLabel?: string;
  background?: string;
  color?: string;
  successColor?: string;
  errorColor?: string;
  width?: number | "100%";
  height?: number;
  radius?: number;
  foldDuration?: number;
  flightDuration?: number;
  resetDelay?: number;
  disabled?: boolean;
  className?: string;
}

export function FoldSend({
  onBeforeSend,
  onSend,
  onSuccess,
  onReset,
  onError,
  idleIcon,
  label = "افزودن به سبد خرید",
  pendingLabel = "در حال افزودن",
  successLabel = "به سبد اضافه شد",
  retryLabel = "تلاش مجدد",
  background = "#8E1523",
  color = "#ffffff",
  successColor = "#8cd8b6",
  errorColor = "#f29b91",
  width = "100%",
  height = 44,
  radius = 12,
  foldDuration = 480,
  flightDuration = 570,
  resetDelay = 1500,
  disabled = false,
  className = "",
}: FoldSendProps) {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<FoldSendStage>("ready");
  const [measuredWidth, setMeasuredWidth] = useState<number>(
    typeof width === "number" ? width : 0
  );
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lock = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const version = useRef(0);

  useEffect(() => {
    const versionRef = version;
    return () => {
      versionRef.current++;
      clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (typeof width === "number") return undefined;

    const node = buttonRef.current;
    if (!node) return undefined;

    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.target instanceof HTMLElement
        ? entries[0].target.offsetWidth
        : node.offsetWidth;
      if (next > 0) setMeasuredWidth(next);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [width]);

  const pending = stage === "fold" || stage === "wait" || stage === "fly";
  const done = stage === "done";
  const failed = stage === "error";
  const flying = stage === "fly";

  const text = done
    ? successLabel
    : failed
      ? retryLabel
      : pending
        ? pendingLabel
        : label;

  const fold = reduce ? 0 : Math.max(0, foldDuration);
  const flight = reduce ? 0 : Math.max(0, flightDuration);

  function send() {
    if (disabled || lock.current) return;
    if (onBeforeSend && !onBeforeSend()) return;
    lock.current = true;
    const token = ++version.current;
    const active = () => token === version.current;

    const later = (ms: number, fn: () => void) => {
      timer.current = setTimeout(() => {
        if (active()) fn();
      }, ms);
    };

    const finish = () => {
      setStage("done");
      later(Math.max(0, resetDelay), () => {
        setStage("ready");
        lock.current = false;
        onReset?.();
      });
      onSuccess?.();
    };

    let folded = false;
    let result: "pending" | "sent" | "failed" = "pending";
    let caughtError: unknown;

    const settle = () => {
      if (!active() || !folded) return;
      if (result === "pending") {
        setStage("wait");
        return;
      }
      if (result === "failed") {
        lock.current = false;
        setStage("error");
        onError?.(caughtError);
        return;
      }
      if (!flight) {
        finish();
        return;
      }
      setStage("fly");
      later(flight, finish);
    };

    setStage("fold");
    later(fold, () => {
      folded = true;
      settle();
    });

    Promise.resolve()
      .then(() => {
        if (active()) return onSend?.();
        return undefined;
      })
      .then(
        () => {
          result = "sent";
          settle();
        },
        (reason) => {
          caughtError = reason;
          result = "failed";
          settle();
        }
      );
  }

  const effectiveWidth =
    typeof width === "number" ? width : measuredWidth > 0 ? measuredWidth : 220;
  const isNarrow = effectiveWidth < 110;
  const glyph = isNarrow ? 12 : Math.round(height * 0.42);
  const weight = reduce ? 0 : Math.min(fold / 1000, 0.32);
  const collapseDelay = pending ? weight * 0.22 : 0;
  const waiting = stage === "wait" && !reduce;
  const travel = Math.min(effectiveWidth * 0.45, height * 1.9);
  const clampedRadius = Math.min(height / 2, radius);

  const surfaceWidth: number | string =
    typeof width === "number" ? width : "100%";

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      className={cn("fold-send", width === "100%" && "w-full min-w-0", className)}
      data-state={stage}
      disabled={disabled}
      aria-label={failed ? `خطا در ارسال. ${retryLabel}` : text}
      aria-disabled={disabled || pending || done}
      aria-busy={pending}
      onClick={send}
      style={{
        color,
        width: width === "100%" ? "100%" : width,
        height,
        borderRadius: clampedRadius,
        fontSize: isNarrow
          ? 10
          : Math.min(16, Math.max(12.5, height * 0.295)),
        cursor: disabled
          ? "not-allowed"
          : pending
            ? "progress"
            : done
              ? "default"
              : "pointer",
        opacity: disabled ? 0.55 : 1,
      }}
      initial={false}
      whileTap={
        disabled || pending || done || reduce ? undefined : { scale: 0.965 }
      }
      transition={{ scale: { type: "spring", stiffness: 520, damping: 27 } }}
    >
      <motion.span
        aria-hidden="true"
        className="fold-send__surface"
        style={{ background }}
        initial={false}
        animate={{
          width: surfaceWidth,
          borderRadius: clampedRadius,
        }}
        transition={{
          duration: stage === "ready" ? 0 : weight,
          ease: EASE,
          delay: collapseDelay,
        }}
      />

      <span className="fold-send__row" aria-hidden="true">
        <span
          className="fold-send__tile"
          style={{ width: glyph, height: glyph }}
        >
          {failed || done ? (
            <motion.svg
              key="status"
              className="fold-send__paper"
              viewBox="0 0 32 32"
              fill="none"
              stroke={failed ? errorColor : successColor}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.6"
              initial={
                reduce
                  ? false
                  : { scale: 0.65, rotate: failed ? -120 : -10, opacity: 0 }
              }
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: weight, ease: EASE }}
            >
              {failed ? (
                <path d="M5 11 A12 12 0 1 1 5 21 M5 4 V12 H13" />
              ) : (
                <motion.path
                  d="M5.5 16 L12.5 23 L26.5 9"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: weight, ease: EASE }}
                />
              )}
            </motion.svg>
          ) : idleIcon ? (
            <>
              {flying && !reduce ? (
                <svg
                  aria-hidden="true"
                  className="fold-send__trail"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                >
                  {[0, 1].map((i) => (
                    <motion.path
                      key={i}
                      d={i ? "M-12 20 L14 20" : "M-8 11 L18 11"}
                      initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                      animate={{
                        pathLength: [0, 0.35, 0.45, 0],
                        pathOffset: [0, 0, 0.35, 1],
                        opacity: [0, 0.75, 0.5, 0],
                      }}
                      transition={{
                        duration: flight / 1000,
                        times: [0, 0.35, 0.7, 1],
                        ease: "easeIn",
                      }}
                      strokeWidth={i ? 1.6 : 2.1}
                    />
                  ))}
                </svg>
              ) : null}

              <motion.span
                key="idle-icon"
                className="flex h-full w-full items-center justify-center"
                initial={reduce ? false : { scale: 0.85, opacity: 0 }}
                animate={
                  flying && !reduce
                    ? {
                        x: [-6, -2, travel * 0.45, travel],
                        y: [0, -1.5, -1, 0],
                        rotate: [-12, 8, 6, 0],
                        scale: [0.95, 1.08, 1.02, 0.72],
                        opacity: [1, 1, 0.92, 0],
                      }
                    : stage === "fold" && !reduce
                      ? {
                          x: [0, -4, -6],
                          y: [0, 1, 0],
                          rotate: [0, -10, -12],
                          scale: [1, 0.92, 0.95],
                          opacity: 1,
                        }
                      : waiting
                        ? {
                            x: -6,
                            y: [0, -1.5, 0],
                            rotate: [-12, -8, -12],
                            opacity: 1,
                          }
                        : { scale: 1, opacity: 1, x: 0, y: 0, rotate: 0 }
                }
                transition={
                  flying
                    ? {
                        duration: flight / 1000,
                        times: [0, 0.25, 0.65, 1],
                        ease: "easeIn",
                      }
                    : stage === "fold"
                      ? { duration: fold / 1000, ease: EASE }
                      : waiting
                        ? { duration: 0.9, ease: "easeInOut", repeat: Infinity }
                        : { duration: reduce ? 0 : 0.18 }
                }
              >
                {idleIcon}
              </motion.span>
            </>
          ) : (
            <>
              {flying && !reduce ? (
                <svg
                  aria-hidden="true"
                  className="fold-send__trail"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                >
                  {[0, 1].map((i) => (
                    <motion.path
                      key={i}
                      d={
                        i
                          ? "M2 23 Q45 22 103 -42"
                          : "M-6 17 Q55 14 148 -114"
                      }
                      initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                      animate={{
                        pathLength: [0, 0.16, 0.28, 0],
                        pathOffset: [0, 0, 0.24, 0.98],
                        opacity: [0, 0.5, 0.36, 0],
                      }}
                      transition={{
                        duration: flight / 1000,
                        times: [0, 0.4, 0.7, 1],
                        ease: "easeIn",
                      }}
                      strokeWidth={i ? 1.5 : 2}
                    />
                  ))}
                </svg>
              ) : null}

              <motion.span
                key="plane"
                className="fold-send__plane"
                initial={reduce ? false : { scale: 0.86, opacity: 0 }}
                animate={
                  flying && !reduce
                    ? {
                        x: [0, -6, travel * 0.15, travel * 0.57, travel],
                        y: [0, 2, -height * 0.1, -height * 0.76, -height * 2.2],
                        rotate: [0, 6, -6, -23, -43],
                        rotateX: [0, 23, 4, -24, -55],
                        scale: [1, 0.94, 1.1, 0.94, 0.55],
                        opacity: [1, 1, 1, 0.92, 0],
                      }
                    : waiting
                      ? { y: [0, -2, 0], rotate: [0, -4, 0] }
                      : {
                          scale: 1,
                          opacity: 1,
                          x: 0,
                          y: 0,
                          rotate: 0,
                          rotateX: 0,
                        }
                }
                transition={
                  flying
                    ? {
                        duration: flight / 1000,
                        times: [0, 0.18, 0.46, 0.74, 1],
                        ease: "easeIn",
                      }
                    : waiting
                      ? { duration: 1.15, ease: "easeInOut", repeat: Infinity }
                      : { duration: reduce ? 0 : 0.18 }
                }
              >
                <motion.svg
                  className="fold-send__paper"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={false}
                  animate={
                    stage === "fold" && !reduce
                      ? {
                          scale: [1, 0.86, 1],
                          rotate: [0, -16, 0],
                          rotateX: [0, 58, -10, 0],
                          rotateY: [0, 20, 0],
                        }
                      : { scale: 1, rotate: 0, rotateX: 0, rotateY: 0 }
                  }
                  transition={{ duration: fold / 1000, ease: "easeInOut" }}
                >
                  {FOLDS.map(([start, mid, end], i) => (
                    <motion.path
                      key={i}
                      initial={false}
                      fill="currentColor"
                      fillOpacity={i === 2 ? 0.29 : 0}
                      strokeWidth={i === 2 ? 1.45 : 2.15}
                      animate={{
                        d:
                          stage === "fold" && !reduce
                            ? [start, mid, end]
                            : pending
                              ? end
                              : start,
                        opacity: i === 2 ? (pending ? 0.85 : 0) : 1,
                      }}
                      transition={{
                        duration: stage === "fold" ? fold / 1000 : 0,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </motion.svg>
              </motion.span>
            </>
          )}
        </span>

        <motion.span
          className="fold-send__label"
          initial={false}
          animate={{
            width: pending ? 0 : "auto",
            opacity: pending ? 0 : 1,
            x: pending ? 6 : 0,
            filter: pending && !reduce ? "blur(3px)" : "blur(0px)",
          }}
          transition={{
            duration: weight,
            ease: EASE,
            width: { duration: weight, ease: EASE, delay: collapseDelay },
            opacity: {
              duration: weight * (pending ? 0.22 : 0.58),
              delay: pending ? 0 : weight * 0.35,
            },
          }}
        >
          <motion.span
            className="fold-send__text"
            style={{
              width: "max-content",
              maxWidth:
                effectiveWidth > 0
                  ? Math.max(0, effectiveWidth - glyph - (isNarrow ? 8 : 16))
                  : "100%",
            }}
            key={done || failed ? text : label}
            initial={reduce || pending ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: weight * 0.8, ease: EASE }}
          >
            {done || failed ? text : label}
          </motion.span>
        </motion.span>
      </span>

      <span className="fold-send__sr" role="status">
        {pending
          ? pendingLabel
          : done
            ? successLabel
            : failed
              ? "عملیات ناموفق"
              : ""}
      </span>
    </motion.button>
  );
}

export default FoldSend;
