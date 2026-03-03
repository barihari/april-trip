"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { getEventsForDate, PERSON_CONFIG } from "@/lib/trips";
import { TripEvent } from "@/lib/types";
import { EventPill } from "./EventPill";

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const TRANSPORT_LABEL: Record<string, string> = {
  plane: "✈️ Plane",
  train: "🚆 Train",
  car: "🚗 Car",
  ferry: "⛴️ Ferry",
};

function formatShortDate(date: string): string {
  const d = new Date(date + "T12:00:00");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function buildAprilGrid(): (string | null)[] {
  const firstDow = new Date("2026-04-01T12:00:00").getDay();
  const daysInMonth = 30;
  const grid: (string | null)[] = [];

  for (let i = 0; i < firstDow; i++) grid.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    grid.push(`2026-04-${String(d).padStart(2, "0")}`);
  }
  while (grid.length % 7 !== 0) grid.push(null);
  return grid;
}

const TRIP_ACTIVE_RANGE = { start: "2026-04-20", end: "2026-04-30" };

export function CalendarGrid() {
  const [selectedEvent, setSelectedEvent] = useState<TripEvent | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{
    x: number;
    y: number;
    above: boolean;
  } | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const grid = buildAprilGrid();

  const handleSelect = useCallback((event: TripEvent, rect: DOMRect) => {
    setSelectedEvent(event);
    const spaceBelow = window.innerHeight - rect.bottom;
    const above = spaceBelow < 220;
    setTooltipPos({
      x: Math.min(
        Math.max(rect.left + rect.width / 2, 150),
        window.innerWidth - 150
      ),
      y: above ? rect.top - 8 : rect.bottom + 8,
      above,
    });
  }, []);

  const handleClose = useCallback(() => {
    setSelectedEvent(null);
    setTooltipPos(null);
  }, []);

  useEffect(() => {
    if (!selectedEvent) return;
    const handler = (e: PointerEvent) => {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(e.target as Node)
      ) {
        handleClose();
      }
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [selectedEvent, handleClose]);

  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS_OF_WEEK.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-semibold text-zinc-500 dark:text-zinc-400 py-1"
          >
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {grid.map((date, i) => {
          if (!date) {
            return <div key={`empty-${i}`} className="aspect-square" />;
          }

          const events = getEventsForDate(date);
          const isInTrip =
            date >= TRIP_ACTIVE_RANGE.start && date <= TRIP_ACTIVE_RANGE.end;
          const dayNum = parseInt(date.split("-")[2]);
          const isToday = date === new Date().toISOString().split("T")[0];

          return (
            <div
              key={date}
              className={[
                "rounded-xl border text-left p-1.5 flex flex-col gap-1 transition-all min-h-[72px] sm:min-h-[88px]",
                isInTrip
                  ? "bg-zinc-50 dark:bg-zinc-800/60 border-zinc-200 dark:border-zinc-700"
                  : "bg-transparent border-transparent text-zinc-300 dark:text-zinc-700",
                isToday
                  ? "ring-2 ring-violet-400 dark:ring-violet-500"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span
                className={[
                  "text-xs font-semibold leading-none",
                  isInTrip
                    ? "text-zinc-800 dark:text-zinc-200"
                    : "text-zinc-300 dark:text-zinc-700",
                ].join(" ")}
              >
                {dayNum}
              </span>
              <div className="flex flex-wrap gap-0.5">
                {events.map((event) => (
                  <EventPill
                    key={event.id}
                    event={event}
                    compact
                    onClick={(rect) => handleSelect(event, rect)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {selectedEvent && tooltipPos && (
        <div
          ref={tooltipRef}
          style={{
            position: "fixed",
            left: `${tooltipPos.x}px`,
            top: `${tooltipPos.y}px`,
            transform: `translateX(-50%) ${tooltipPos.above ? "translateY(-100%)" : ""}`,
          }}
          className="z-50 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-700 p-4 w-64 animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-start gap-2">
            {selectedEvent.emoji && (
              <span className="text-xl shrink-0">{selectedEvent.emoji}</span>
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {selectedEvent.location}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                {selectedEvent.description}
              </p>
            </div>
          </div>
          <div className="mt-2 space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
            <p>
              {formatShortDate(selectedEvent.startDate)}
              {selectedEvent.startDate !== selectedEvent.endDate &&
                ` – ${formatShortDate(selectedEvent.endDate)}`}
            </p>
            {selectedEvent.transport && (
              <p>{TRANSPORT_LABEL[selectedEvent.transport]}</p>
            )}
            {!selectedEvent.confirmed && (
              <span className="inline-block mt-1 text-[10px] bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full font-medium">
                Tentative
              </span>
            )}
          </div>
          <p className="mt-2 text-[10px] text-zinc-400 dark:text-zinc-500 capitalize">
            {PERSON_CONFIG[selectedEvent.person].label}
          </p>
        </div>
      )}
    </div>
  );
}
