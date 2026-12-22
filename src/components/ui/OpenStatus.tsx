"use client";

import { useEffect, useState } from "react";
import type { Weekday } from "@/config/site";
import { formatTime, weeklySchedule } from "@/lib/business";
import { cn } from "@/lib/cn";

const TIME_ZONE = "Asia/Kolkata";
const WEEK: Weekday[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAY = 24 * 60;

type Status = { open: true; closes: string } | { open: false; opens: string | null };

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Current weekday (0 = Monday) and minutes since midnight at the gym, whatever the visitor's own time zone. */
function gymNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: WEEK.indexOf(get("weekday") as Weekday), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function computeStatus(schedule: NonNullable<typeof weeklySchedule>): Status {
  const { day, minutes } = gymNow();
  // Slots as absolute minutes from this Monday 00:00; a slot that closes at or before it opens runs past midnight.
  const slots = schedule.map((s) => {
    const start = WEEK.indexOf(s.day) * DAY + toMinutes(s.opens);
    let end = WEEK.indexOf(s.day) * DAY + toMinutes(s.closes);
    if (end <= start) end += DAY;
    return { start, end, s };
  });
  const now = day * DAY + minutes;

  // Check this week and last week's slots (for a Sunday-night shift running into Monday).
  for (const offset of [0, -7 * DAY]) {
    const current = slots.find((x) => now >= x.start + offset && now < x.end + offset);
    if (current) return { open: true, closes: formatTime(current.s.closes) };
  }

  // Next opening within the coming week.
  let best: { wait: number; s: (typeof slots)[number]["s"] } | null = null;
  for (const x of slots) {
    let wait = x.start - now;
    if (wait <= 0) wait += 7 * DAY;
    if (!best || wait < best.wait) best = { wait, s: x.s };
  }
  if (!best) return { open: false, opens: null };
  const daysAhead = (WEEK.indexOf(best.s.day) - day + 7) % 7;
  const sameDayLater = daysAhead === 0 && best.wait < DAY;
  const when = sameDayLater ? "" : daysAhead === 1 ? "tomorrow " : `${best.s.day} `;
  return { open: false, opens: `${when}${formatTime(best.s.opens)}` };
}

/** "Open now · Closes 11:00 PM" / "Closed now · Opens tomorrow 5:30 AM", in the gym's time zone. */
export function OpenStatus({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    if (!weeklySchedule) return;
    const schedule = weeklySchedule;
    const update = () => setStatus(computeStatus(schedule));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!weeklySchedule) return null;

  // Before hydration, reserve the line's height so nothing shifts when it appears.
  if (!status) return <p aria-hidden className={cn("invisible text-sm", className)}>Open now</p>;

  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 text-sm", className)}>
      <span
        aria-hidden
        className={cn("h-2 w-2 shrink-0 rounded-full", status.open ? "bg-white" : "border border-white/50")}
      />
      <span className="font-semibold text-white">{status.open ? "Open now" : "Closed now"}</span>
      <span className="text-mute">
        {status.open ? `· Closes ${status.closes}` : status.opens ? `· Opens ${status.opens}` : ""}
      </span>
    </p>
  );
}
