"use client";

import { useGroupedScheduleEntries } from "@/hooks/useGroupedScheduleEntries";
import { useScheduleEntries } from "@/hooks/useScheduleEntries";

import SectionTitle from "./components/SectionTitle";
import ScheduleEventCard from "../EventCard/EventCard";
import { Box, Card, Text } from "@/ui/components";

export default function SchedulePanel() {
  const entries = useScheduleEntries();
  const groups = useGroupedScheduleEntries(entries);

  return (
    <Card
      as="aside"
      aria-label="Schedule panel"
      variant="elevated"
      radius={{ base: "md", md: "lg" }}
      css={{
        backgroundColor: "surface2",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "borderSubtle",

        padding: { base: "16px", md: "20px" },
      }}
    >
      <Box
        flex
        align="center"
        justify="center"
        css={{ padding: "8px 0 16px 0" }}
      >
        <Text
          as="h2"
          css={{
            color: "fg",
            fontSize: "20px",
            lineHeight: "26px",
            fontWeight: 600,
            letterSpacing: "-0.3px",
            margin: 0,
          }}
        >
          {"My schedule"}
        </Text>
      </Box>

      <Box css={{ display: "grid", gap: { base: "16px", md: "20px" } }}>
        {groups.map((group) => (
          <Box
            key={group.day.toISOString()}
            css={{ display: "grid", gap: "12px" }}
          >
            <SectionTitle day={group.day} />

            {group.entries.length === 0 ? (
              <Card
                radius="md"
                css={{
                  backgroundColor: "surface3",
                  color: "textSecondary",
                  padding: "16px",
                }}
              >
                <Text as="div" variant="muted" size="md">
                  No events today.
                </Text>
              </Card>
            ) : (
              <Box css={{ display: "grid", gap: "10px" }}>
                {group.entries.map((item) => (
                  <ScheduleEventCard
                    key={`${item.type}:${item.id}`}
                    entry={item}
                  />
                ))}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Card>
  );
}
