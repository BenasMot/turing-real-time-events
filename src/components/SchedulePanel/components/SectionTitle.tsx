import { Text } from "@/ui/components";

export interface SectionTitleProps {
  day: Date;
  className?: string;
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function formatDayTitle(day: Date, now: Date) {
  const mmdd = `${pad2(day.getMonth() + 1)}-${pad2(day.getDate())}`;

  const isToday =
    day.getFullYear() === now.getFullYear() &&
    day.getMonth() === now.getMonth() &&
    day.getDate() === now.getDate();

  const tomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );

  const isTomorrow =
    day.getFullYear() === tomorrow.getFullYear() &&
    day.getMonth() === tomorrow.getMonth() &&
    day.getDate() === tomorrow.getDate();

  if (isToday) return `${mmdd}, Today`;
  if (isTomorrow) return `${mmdd}, Tomorrow`;
  return mmdd;
}

export default function SectionTitle(props: SectionTitleProps) {
  const { day, className } = props;
  const now = new Date();

  return (
    <Text
      as="div"
      className={className}
      css={{
        color: "textSecondary",
        fontSize: "md",
        lineHeight: "md",
        fontWeight: 600,
        opacity: 0.85,
      }}
    >
      {formatDayTitle(day, now)}
    </Text>
  );
}
