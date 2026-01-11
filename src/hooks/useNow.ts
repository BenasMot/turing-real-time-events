"use client";

import { useEffect, useState } from "react";

export interface UseNowOptions {
  intervalMs?: number;
  alignToMinute?: boolean;
}

export const DEFAULT_NOW_INTERVAL_MS = 60_000;

function msUntilNextMinute(nowMs: number) {
  const nextMinuteMs = Math.ceil(nowMs / 60_000) * 60_000;
  return nextMinuteMs - nowMs;
}

export function useNow(options: UseNowOptions = {}) {
  const { intervalMs = DEFAULT_NOW_INTERVAL_MS, alignToMinute = true } =
    options;

  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const startInterval = () => {
      intervalId = setInterval(() => {
        setNowMs(Date.now());
      }, intervalMs);
    };

    if (!alignToMinute) {
      startInterval();
      return () => {
        if (intervalId) clearInterval(intervalId);
      };
    }

    const timeoutMs = msUntilNextMinute(Date.now());
    const timeoutId = setTimeout(() => {
      setNowMs(Date.now());
      startInterval();
    }, timeoutMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [intervalMs, alignToMinute]);

  return nowMs;
}

export interface TimeWindowOptions {
  nowMs: number;
  startMs: number;
  endMs: number;
  leewayBeforeMs?: number;
  leewayAfterMs?: number;
}

export function isWithinWindow(options: TimeWindowOptions) {
  const {
    nowMs,
    startMs,
    endMs,
    leewayBeforeMs = 0,
    leewayAfterMs = 0,
  } = options;

  return startMs - leewayBeforeMs <= nowMs && nowMs < endMs + leewayAfterMs;
}
