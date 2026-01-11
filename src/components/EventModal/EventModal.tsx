"use client";

import type { ScheduleEntry } from "@/types/ScheduleEntry";
import { ScheduleEntryType } from "@/types/ScheduleEntry";
import { Box, Button, Label, Modal, ModalContent, Text } from "@/ui/components";
import { useMemo, useState } from "react";
import { isWithinWindow, useNow } from "@/hooks/useNow";

export interface EventModalProps {
  entry: ScheduleEntry;
  isOpen?: boolean;
  onClose?: () => void;
}

export default function EventModal(props: EventModalProps) {
  const { entry, isOpen: isOpenProp, onClose } = props;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = typeof isOpenProp === "boolean";
  const isOpen = isControlled ? (isOpenProp as boolean) : uncontrolledOpen;

  const title = entry.summary ?? "Event";
  const url = entry.url ?? undefined;

  const start = entry.start;
  const end = entry.end;

  const isReview = entry.type === ScheduleEntryType.review;

  const nowMs = useNow();
  const leewayMs = 10 * 60 * 1000;
  const startMs = start.getTime();
  const endMs = end.getTime();

  const isWithinLiveWindow = isWithinWindow({
    nowMs,
    startMs,
    endMs,
    leewayBeforeMs: leewayMs,
    leewayAfterMs: leewayMs,
  });

  const canOpenUrl = Boolean(url) && isWithinLiveWindow;

  const handleClose = () => {
    if (!isControlled) setUncontrolledOpen(false);
    onClose?.();
  };

  const startLabel = useMemo(
    () => formatTimeRangeLabel(start, end),
    [start, end],
  );

  const relativeLabel = useMemo(
    () => formatRelativeWindowLabel(nowMs, start, end),
    [nowMs, start, end],
  );

  return (
    <Modal isOpen={isOpen} onEscClick={handleClose} onOffClick={handleClose}>
      <ModalContent title={title} onClose={handleClose}>
        <Box flex direction="column" gap="40px" css={{ width: "100%" }}>
          <Box flex direction="column" gap="10px" css={{ width: "100%" }}>
            <Text as="div" variant="muted" css={{ opacity: 0.6 }}>
              {startLabel}
            </Text>

            {isReview ? (
              <Label
                text="CORRECTION"
                kind="info"
                muted
                transform="uppercase"
                css={{ letterSpacing: "0.02em" }}
              />
            ) : null}
          </Box>

          <Text as="div" variant="muted" css={{ opacity: 0.6 }}>
            {relativeLabel}
          </Text>

          <Button
            variant="primary"
            size="md"
            href={url ?? "#"}
            disabled={!canOpenUrl}
            css={{
              width: "100%",
              height: "60px",
              justifyContent: "center",
              fontWeight: 500,
              fontSize: "18px",
              lineHeight: "20px",
            }}
          >
            Join meeting
          </Button>
        </Box>
      </ModalContent>
    </Modal>
  );
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formatTimeHHMM(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function formatDayLabel(d: Date) {
  const now = new Date();

  const isToday =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();

  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );
  const isTomorrow =
    d.getFullYear() === tomorrow.getFullYear() &&
    d.getMonth() === tomorrow.getMonth() &&
    d.getDate() === tomorrow.getDate();

  const mmdd = `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

  if (isToday) return `${mmdd}, Today`;
  if (isTomorrow) return `${mmdd}, Tomorrow`;
  return mmdd;
}

function formatTimeRangeLabel(start: Date, end: Date) {
  const day = formatDayLabel(start);
  const startTime = formatTimeHHMM(start);
  const endTime = formatTimeHHMM(end);
  const tz = formatGMTOffsetLabel(start);
  return `${day} ${startTime}-${endTime} (${tz})`;
}

function formatGMTOffsetLabel(d: Date) {
  const offsetMinutes = -d.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMinutes);
  const hh = pad2(Math.floor(abs / 60));
  const mm = pad2(abs % 60);
  return mm === "00" ? `GMT${sign}${hh}` : `GMT${sign}${hh}:${mm}`;
}

function formatRelativeWindowLabel(nowMs: number, start: Date, end: Date) {
  const startMs = start.getTime();
  const endMs = end.getTime();

  if (nowMs < startMs) {
    return `Starts in: ${formatDurationLabel(startMs - nowMs)}.`;
  }

  if (nowMs < endMs) {
    return `Ends in: ${formatDurationLabel(endMs - nowMs)}.`;
  }

  return `Ended: ${formatDurationLabel(nowMs - endMs)} ago.`;
}

function formatDurationLabel(diffMs: number) {
  const totalMinutes = Math.floor(Math.abs(diffMs) / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes - days * 60 * 24) / 60);
  const minutes = totalMinutes - days * 60 * 24 - hours * 60;

  const parts: string[] = [];
  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}min`);

  return parts.length ? parts.join(" ") : "0min";
}
