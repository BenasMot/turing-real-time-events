import type { Meta, StoryObj } from "@storybook/react";
import { EventCategory } from "@/types/Event";
import { ReviewState } from "@/types/Review";
import { ScheduleEntryType, type ScheduleEntry } from "@/types/ScheduleEntry";
import ScheduleEventCard from "./EventCard";

const baseEventEntry: ScheduleEntry = {
  type: ScheduleEntryType.event,
  id: 101,
  summary: "Intro to Real-Time Events",
  url: "#",
  category: EventCategory.open_session,
  start: new Date("2026-01-11T09:00:00.000Z"),
  end: new Date("2026-01-11T09:30:00.000Z"),
};

const meta: Meta<typeof ScheduleEventCard> = {
  title: "Components/Schedule/ScheduleEventCard",
  component: ScheduleEventCard,
  parameters: {
    layout: "padded",
    backgrounds: {
      default: "black-18",
      values: [{ name: "black-18", value: "#2E3038" }],
    },
  },
  args: {
    entry: baseEventEntry,
  },
};

export default meta;

type Story = StoryObj<typeof ScheduleEventCard>;

export const Neutral: Story = {};

export const InProgress_Live: Story = {
  args: {
    entry: {
      type: ScheduleEntryType.review,
      id: 201,
      summary: "Capstone project",
      url: "#",
      state: ReviewState.in_progress,
      start: new Date("2026-01-11T09:00:00.000Z"),
      end: new Date("2026-01-11T09:45:00.000Z"),
    },
  },
};

export const Past: Story = {
  args: {
    entry: {
      ...baseEventEntry,
      start: new Date("2026-01-11T08:00:00.000Z"),
      end: new Date("2026-01-11T08:30:00.000Z"),
    },
  },
};

export const Overdue: Story = {
  args: {
    entry: {
      type: ScheduleEntryType.review,
      id: 202,
      summary: "Capstone project",
      url: "#",
      state: ReviewState.pending,
      start: new Date("2026-01-11T08:00:00.000Z"),
      end: new Date("2026-01-11T08:45:00.000Z"),
    },
  },
};

export const Interactive_Button: Story = {};

export const Interactive_Link: Story = {};

export const LongTitle: Story = {
  args: {
    entry: {
      ...baseEventEntry,
      summary:
        "Advanced Event Processing and Durable Workflows: Building Real-Time Systems That Scale Across Teams",
    },
  },
};

export const Kinds: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
      <ScheduleEventCard
        {...args}
        entry={{
          ...baseEventEntry,
          category: EventCategory.open_session,
          summary: "Session: Event Streams 101",
        }}
      />
      <ScheduleEventCard
        {...args}
        entry={{
          ...baseEventEntry,
          category: EventCategory.meeting,
          summary: "Meeting: Mentorship check-in",
        }}
      />
      <ScheduleEventCard
        {...args}
        entry={{
          type: ScheduleEntryType.review,
          id: 203,
          summary: "Correction: Fix schedule item",
          url: "#",
          state: ReviewState.pending,
          start: new Date("2026-01-11T11:00:00.000Z"),
          end: new Date("2026-01-11T11:30:00.000Z"),
        }}
      />
    </div>
  ),
};
