import { EventCategory } from "@/types/Event";
import { ReviewState } from "@/types/Review";
import { ScheduleEntry, ScheduleEntryType } from "@/types/ScheduleEntry";
import { Box, ClickableCard, Label, Text } from "@/ui/components";
import EventModal from "../EventModal/EventModal";
import { useState } from "react";

export type ScheduleEventKind = "session" | "meeting" | "correction";

export type ScheduleEventState = "neutral" | "in_progress" | "past" | "overdue";

export interface ScheduleEventCardProps {
  entry: ScheduleEntry;
  className?: string;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formatTimeHHMM(d: Date) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function getPresentation(entry: ScheduleEntry): {
  title: string;
  kind: ScheduleEventKind;
  kindLabel: string;
  state: ScheduleEventState;
  statusLabel?: string;
  startTime: string;
  endTime: string;
} {
  const now = Date.now();
  const startTime = formatTimeHHMM(entry.start);
  const endTime = formatTimeHHMM(entry.end);

  const isPast = entry.end.getTime() < now;
  const isOngoing = entry.start.getTime() <= now && entry.end.getTime() > now;

  if (entry.type === ScheduleEntryType.event) {
    const kind =
      entry.category === EventCategory.meeting ? "meeting" : "session";

    return {
      title: entry.summary,
      kind,
      kindLabel: kind === "meeting" ? "MEETING" : "SESSION",
      state: isPast ? "past" : isOngoing ? "in_progress" : "neutral",
      statusLabel: isOngoing ? "Live" : undefined,
      startTime,
      endTime,
    };
  }

  const isOverdue = entry.state !== ReviewState.completed && isPast;

  let state: ScheduleEventState = "neutral";
  let statusLabel: string | undefined;

  if (entry.state === ReviewState.completed) {
    state = "past";
  } else if (isOverdue) {
    state = "overdue";
    statusLabel = "Overdue";
  } else if (isOngoing) {
    state = "in_progress";
    statusLabel = "Live";
  } else {
    state = "neutral";
  }

  return {
    title: entry.summary,
    kind: "correction",
    kindLabel: "CORRECTION",
    state,
    statusLabel,
    startTime,
    endTime,
  };
}

export default function ScheduleEventCard(props: ScheduleEventCardProps) {
  const { entry, className } = props;

  const { title, kind, kindLabel, startTime, endTime, state, statusLabel } =
    getPresentation(entry);

  const ariaLabel = `${entry.summary}, ${startTime}–${endTime}`;

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const isInProgress = state === "in_progress";
  const isPast = state === "past";
  const isOverdue = state === "overdue";

  const fg = "cardFg";

  const kindColor =
    kind === "correction"
      ? "focusRing"
      : kind === "meeting"
        ? "yellow.2"
        : "textSecondary";

  const showTimes = !isOverdue;

  const statusKind = isOverdue
    ? "danger"
    : isInProgress
      ? "warning"
      : "neutral";

  return (
    <>
      <ClickableCard
        onClick={handleClick}
        aria-label={ariaLabel}
        className={className}
        padding="none"
        css={{
          ...(isInProgress ? { backgroundColor: "warning" } : null),
          ...(isPast ? { opacity: 0.4, color: "textSecondary" } : null),
          ...(isPast ? { _hover: { filter: "brightness(1.08)" } } : null),
          height: "48px",
          padding: "6px 12px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <Box
          flex
          align="center"
          justify="space-between"
          gap="12px"
          css={{ flex: "1 1 auto" }}
        >
          <Box flex direction="column" justify="center" gap="2px">
            <Text
              as="div"
              css={{
                fontSize: "md",
                lineHeight: "md",
                fontWeight: 400,
                color: fg,
                ...(isPast ? { color: "textSecondary" } : null),
              }}
              truncate
              title={title}
            >
              {title}
            </Text>

            <Label
              text={kindLabel}
              kind="neutral"
              size="sm"
              muted
              transform="uppercase"
              css={{
                letterSpacing: "0.02em",
                color: kindColor,
                ...(isPast ? { color: "textSecondary" } : null),
              }}
            />
          </Box>

          <Box
            css={{
              flex: "0 0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "12px",
            }}
          >
            {statusLabel ? (
              <Label
                text={statusLabel}
                kind={statusKind}
                size="sm"
                css={{
                  ...(isPast ? { color: "textSecondary" } : null),
                  ...(isInProgress ? { color: "warning" } : null),
                  ...(isOverdue ? { color: "danger" } : null),
                }}
              />
            ) : null}

            {showTimes ? (
              <Box
                aria-label="time range"
                flex
                direction="column"
                align="flex-end"
                gap="2px"
                css={{
                  color: fg,
                  opacity: 0.5,
                  ...(isPast ? { color: "textSecondary" } : null),
                }}
              >
                {startTime ? (
                  <Text
                    as="div"
                    css={{ fontSize: "sm", lineHeight: "sm", fontWeight: 400 }}
                  >
                    {startTime}
                  </Text>
                ) : null}
                {endTime ? (
                  <Text
                    as="div"
                    css={{ fontSize: "sm", lineHeight: "sm", fontWeight: 400 }}
                  >
                    {endTime}
                  </Text>
                ) : null}
              </Box>
            ) : null}
          </Box>
        </Box>
      </ClickableCard>

      <EventModal entry={entry} isOpen={isModalOpen} onClose={handleClose} />
    </>
  );
}
