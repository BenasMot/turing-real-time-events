import type { Meta, StoryObj } from "@storybook/react";
import ScheduleEventCard from "./ScheduleEventCard";

const meta: Meta<typeof ScheduleEventCard> = {
  title: "Components/Schedule/ScheduleEventCard",
  component: ScheduleEventCard,
  parameters: {
    layout: "padded",
  },
  args: {
    title: "Intro to Real-Time Events",
    kind: "session",
    startTime: "09:00",
    endTime: "09:30",
    state: "neutral",
  },
};

export default meta;

type Story = StoryObj<typeof ScheduleEventCard>;

export const Neutral: Story = {};

export const InProgress_Live: Story = {
  args: {
    state: "in_progress",
    statusLabel: "Live",
  },
};

export const Past: Story = {
  args: {
    state: "past",
  },
};

export const Overdue: Story = {
  args: {
    state: "overdue",
    statusLabel: "Overdue",
  },
};

export const Interactive_Button: Story = {
  args: {
    onClick: () => {},
    "aria-label": "Open event details",
  },
};

export const Interactive_Link: Story = {
  args: {
    href: "#",
    "aria-label": "Go to event",
  },
};

export const NoTimes: Story = {
  args: {
    startTime: undefined,
    endTime: undefined,
    statusLabel: undefined,
  },
};

export const LongTitle: Story = {
  args: {
    title:
      "Advanced Event Processing and Durable Workflows: Building Real-Time Systems That Scale Across Teams",
  },
};

export const Kinds: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: 12, maxWidth: 520 }}>
      <ScheduleEventCard {...args} kind="session" title="Session: Event Streams 101" />
      <ScheduleEventCard {...args} kind="meeting" title="Meeting: Mentorship check-in" />
      <ScheduleEventCard {...args} kind="correction" title="Correction: Fix schedule item" />
    </div>
  ),
};