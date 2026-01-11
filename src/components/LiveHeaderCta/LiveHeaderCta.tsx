"use client";

import { useLiveScheduleEntry } from "@/hooks/useLiveScheduleEntry";
import { useNow, isWithinWindow } from "@/hooks/useNow";
import { ScheduleEntryType } from "@/types/ScheduleEntry";
import { Button } from "@/ui/components";

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formatTimeHHMM(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

export default function LiveHeaderCta() {
  const { entry } = useLiveScheduleEntry();
  const nowMs = useNow();

  if (!entry) return null;

  const url = entry.url ?? undefined;

  const startMs = entry.start.getTime();
  const endMs = entry.end.getTime();
  const leewayMs = 10 * 60 * 1000;

  const canOpenUrl =
    Boolean(url) &&
    isWithinWindow({
      nowMs,
      startMs,
      endMs,
      leewayBeforeMs: leewayMs,
      leewayAfterMs: leewayMs,
    });

  const time = formatTimeHHMM(entry.start);
  const label =
    entry.type === ScheduleEntryType.review ? "correction" : "session";
  const text = `Open ${label} (${entry.summary}) at ${time}`;

  return (
    <Button
      variant="primary"
      size="md"
      href={url ?? "#"}
      disabled={!canOpenUrl}
    >
      {text}
    </Button>
  );
}
