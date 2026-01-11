# Turing Real-Time Events Dashboard

Real-time(-ish) schedule dashboard for an educational platform. It aggregates multiple event sources into a single timeline, highlights what’s currently live, and provides a detail view with a quick “join” action.

## Setup

```/dev/null/sh#L1-8
# prereq: Node.js (see .nvmrc)
npm install
npm run dev

# optional
npm run lint
npm run storybook
npm run build
```

## Architecture & key decisions

### Next.js (App Router)

I used Next.js for:

- **SSR** to pre-render the initial view and reduce perceived loading time
- **App Router** conventions and ergonomics (server components + client components where needed)

The home page prefetches schedule data on the server and hydrates it on the client.

### Styling: CSS Modules → Panda + a small component library

I initially tried **CSS Modules**, but quickly started disliking the verbosity and the “split brain” of jumping between component code and separate stylesheet files for small UI changes.

I moved to **Panda CSS** and built a small **component library** (`src/ui`) to:

- Keep styling co-located with components
- Standardize primitives (layout, typography, buttons, cards, modals)
- Make it easier to evolve the design system incrementally

Longer term, I’d extract the UI library into a separate package (ideally a monorepo alongside the Next.js app) to improve reuse and keep app code focused on product logic.

### React Query (TanStack Query) for fetching + caching + “state”

I used React Query because it’s a strong fit for this problem:

- Handles **SSR prefetch + client hydration** cleanly
- Has a built-in `refetchInterval` mechanism for periodic refresh without manual timers
- Provides **caching** and background revalidation primitives out of the box
- Works as a lightweight “state context” for server data, letting multiple parts of the UI consume the same canonical schedule state

Concretely:

- The schedule list and the header “live” CTA both read from the same cached `scheduleEntries` query.
- This avoids duplicating fetching logic and keeps UI consistent.

### Domain modeling: unify sources into `ScheduleEntry`

The mocked APIs return different shapes (events vs reviews). I normalize them into a single union type (`ScheduleEntry`) with `start/end` as `Date` and a `type` discriminator. That keeps UI logic simpler and makes sorting/grouping consistent.

### `useNow` for unified time updates

Anything “time aware” (live indicators, relative time labels, join-window gating) needs a shared notion of “now” that updates over time.

I introduced `useNow` to:

- Provide a single, consistent “clock” for the entire page
- Avoid ad-hoc timers sprinkled across components
- Optionally align updates to minute boundaries (stable, predictable UI updates)

This separates concerns:

- **Data refresh** comes from React Query refetching
- **Time-based UI** updates come from `useNow`

## TODOs / what I’d improve with more time

### Responsive layout for the main page (high priority)

The main page currently uses a fixed multi-column grid that’s designed for desktop. I’d implement proper responsive behavior:

- Mobile: single column (schedule stacked above content)
- Tablet: 2 columns where space allows
- Desktop: current multi-column layout

This is the biggest remaining gap vs the “responsive layout” requirement.

### Loading and error states for schedule data (high priority)

Right now the schedule falls back to an empty array when data is not available, which makes it hard to distinguish:

- “Loading”
- “Error”
- “Truly empty schedule”

I’d add:

- Skeleton loading UI for the schedule list
- Inline error state with a retry button
- Clear empty states (“No events today” vs “No events in schedule”)

### Live indicator consistency across entry types

The UI has a “live CTA” in the header, and reviews can show “Live” based on state. I’d make live status consistent for meetings/open sessions too by computing “live now” from `start/end` and surfacing it on the cards (optionally with a leeway window).

### Deduplicate time formatting utilities

Time formatting helpers exist in a few components. I’d move these into shared utilities to:

- Reduce duplication
- Ensure consistent formatting
- Make them easier to test

### Visual regression testing — Playwright screenshots of Storybook stories

I’d add visual testing by screenshotting Storybook stories via Playwright:

- Catch UI regressions in cards/modals/states across viewports
- Snapshot different entry states (live, past, overdue, etc.)
- Run in CI as a fast “UI contract” layer

### Unit tests — utilities and edge cases

I’d add unit tests for “pure” utilities and business logic:

- date/time formatting helpers
- time-window calculations (leeway logic)
- grouping logic (once upgraded to urgency-based grouping)

These tests would focus on correctness around boundaries (exact start/end times, timezone-related day boundaries, overdue detection, etc.).

### i18n — centralized copy + multilingual UI

I’d add an i18n layer to:

- Avoid hardcoded UI strings and keep all copy co-located in one place
- Enable multilingual UI (since Turing College operates across multiple countries)
