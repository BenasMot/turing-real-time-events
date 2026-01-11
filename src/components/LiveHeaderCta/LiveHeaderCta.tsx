"use client";

import { Button } from "@/ui/components";
import { ScheduleEntryType } from "@/types/ScheduleEntry";
import { useLiveScheduleEntry } from "@/hooks/useLiveScheduleEntry";

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formatTimeHHMM(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

export default function LiveHeaderCta() {
  const { entry } = useLiveScheduleEntry();

  if (!entry) return null;

  const url = entry.url ?? undefined;
  const time = formatTimeHHMM(entry.start);

  const label =
    entry.type === ScheduleEntryType.review ? "correction" : "session";

  const text = `Open ${label} (${entry.summary}) at ${time}`;

  return (
    <Button variant="primary" size="md" href={url ?? "#"} disabled={!url}>
      {text}
    </Button>
  );
}
