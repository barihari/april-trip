"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { TRIP_EVENTS, getTripDays, PERSON_CONFIG } from "@/lib/trips";
import { TripEvent, Person } from "@/lib/types";

const TRANSPORT_ICON: Record<string, string> = {
  plane: "✈️",
  train: "🚆",
  car: "🚗",
  ferry: "⛴️",
};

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

function positionFor(days: string[], date: string): number {
  const idx = days.indexOf(date);
  return idx === -1 ? 0 : idx;
}

interface EventBarProps {
  event: TripEvent;
  days: string[];
  onSelect: (event: TripEvent, rect: DOMRect) => void;
}

function EventBar({ event, days, onSelect }: EventBarProps) {
  const cfg = PERSON_CONFIG[event.person];
  const startIdx = positionFor(days, event.startDate);
  const endIdx = positionFor(days, event.endDate);
  const total = days.length;
  const btnRef = useRef<HTMLButtonElement>(null);

  if (days.indexOf(event.startDate) === -1) return null;

  const leftPct = (startIdx / total) * 100;
  const widthPct = ((endIdx - startIdx + 1) / total) * 100;

  return (
    <button
      ref={btnRef}
      onPointerDown={(e) => e.stopPropagation()}
      onClick={() => btnRef.current && onSelect(event, btnRef.current.getBoundingClientRect())}
      style={{
        left: `${leftPct}%`,
        width: `${widthPct}%`,
        top: "3px",
        bottom: "3px",
      }}
      className={[
        "absolute rounded-lg px-1 font-medium text-white shadow-sm",
        "flex flex-col items-center justify-center overflow-hidden transition-all hover:brightness-110 active:scale-95",
        cfg.bar,
        !event.confirmed
          ? "border border-dashed border-yellow-300/80"
          : "border border-white/20",
      ].join(" ")}
    >
      {event.emoji && <span className="shrink-0 text-sm leading-none">{event.emoji}</span>}
      <span className="truncate leading-tight text-[9px] w-full text-center">
        {event.location}
      </span>
      {false}
    </button>
  );
}

function TransportMarker({
  event,
  days,
}: {
  event: TripEvent;
  days: string[];
}) {
  if (!event.transport) return null;
  const startIdx = positionFor(days, event.startDate);
  if (days.indexOf(event.startDate) === -1 || startIdx === 0) return null;

  const total = days.length;
  const leftPct = (startIdx / total) * 100;

  return (
    <div
      style={{ left: `calc(${leftPct}% - 10px)`, top: "-18px" }}
      className="absolute text-sm pointer-events-none select-none z-10"
      title={event.transport}
    >
      {TRANSPORT_ICON[event.transport]}
    </div>
  );
}

// Vertical "today" / "meet" marker
function DayMarker({
  date,
  days,
  label,
  color,
}: {
  date: string;
  days: string[];
  label: string;
  color: string;
}) {
  const idx = days.indexOf(date);
  if (idx === -1) return null;
  const total = days.length;
  const leftPct = ((idx + 0.5) / total) * 100;

  return (
    <div
      style={{ left: `${leftPct}%` }}
      className="absolute inset-y-0 flex flex-col items-center pointer-events-none z-20"
    >
      <div className={`w-px h-full ${color} opacity-30`} />
      <span
        className={`absolute top-0 text-[9px] font-bold ${color} opacity-60 whitespace-nowrap -translate-x-1/2`}
      >
        {label}
      </span>
    </div>
  );
}

type Lane = {
  person: Person;
  label: string;
};

const LANES: Lane[] = [
  { person: "you", label: "Saleena" },
  { person: "friend", label: "Claire" },
  { person: "together", label: "Together" },
];

export function Timeline() {
  const days = getTripDays();
  const [selectedEvent, setSelectedEvent] = useState<TripEvent | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{
    x: number;
    y: number;
    above: boolean;
  } | null>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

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
    <div className="overflow-x-auto">
      <div className="min-w-[600px]">

        {/* Day header */}
        <div className="flex mb-1 pl-[70px]">
          {days.map((day) => (
            <div
              key={day}
              className="flex-1 text-center text-xs font-semibold text-zinc-500 dark:text-zinc-400 py-1"
            >
              <span className="hidden sm:block">{formatShortDate(day)}</span>
              <span className="sm:hidden">{parseInt(day.split("-")[2])}</span>
            </div>
          ))}
        </div>

        {/* Lanes */}
        <div className="space-y-3">
          {LANES.map(({ person, label }) => {
            const cfg = PERSON_CONFIG[person];
            const laneEvents = TRIP_EVENTS.filter((e) => e.person === person);

            return (
              <div key={person} className="flex items-stretch">
                {/* Lane label */}
                <div
                  className={[
                    "w-[70px] shrink-0 flex items-center justify-end pr-2 text-xs font-semibold rounded-l-xl",
                    cfg.bgLight,
                    cfg.bgDark,
                    cfg.text,
                    cfg.textDark,
                  ].join(" ")}
                >
                  {label}
                </div>

                {/* Lane track */}
                <div
                  className={[
                    "flex-1 rounded-r-xl min-h-[58px] relative",
                    cfg.bgLight,
                    cfg.bgDark,
                    "border-l-2",
                    cfg.border,
                  ].join(" ")}
                >
                  {/* Day gridlines */}
                  <div className="absolute inset-0 flex pointer-events-none">
                    {days.map((day, i) => (
                      <div
                        key={day}
                        className={[
                          "flex-1 h-full",
                          i > 0
                            ? "border-l border-zinc-200 dark:border-zinc-700/40"
                            : "",
                        ].join(" ")}
                      />
                    ))}
                  </div>

                  {/* Event bars */}
                  {laneEvents.map((event) => (
                    <EventBar
                      key={event.id}
                      event={event}
                      days={days}
                      onSelect={handleSelect}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom date axis */}
        <div className="flex mt-1 pl-[70px]">
          {days.map((day) => (
            <div
              key={day}
              className="flex-1 text-center text-[10px] text-zinc-400 dark:text-zinc-600"
            >
              Apr {parseInt(day.split("-")[2])}
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip */}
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
        </div>
      )}
    </div>
  );
}
