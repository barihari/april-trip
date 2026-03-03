"use client";

import { TripEvent } from "@/lib/types";
import { PERSON_CONFIG } from "@/lib/trips";

interface DayDetailProps {
  date: string;
  events: TripEvent[];
  onClose: () => void;
}

const TRANSPORT_LABEL: Record<string, string> = {
  plane: "✈️ Plane",
  train: "🚆 Train",
  car: "🚗 Car",
  ferry: "⛴️ Ferry",
};

export function DayDetail({ date, events, onClose }: DayDetailProps) {
  const d = new Date(date + "T12:00:00");
  const label = d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-md p-6 border border-zinc-200 dark:border-zinc-700">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            {label}
          </h3>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 text-xl leading-none ml-4"
          >
            ×
          </button>
        </div>

        {events.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            No events on this day.
          </p>
        ) : (
          <ul className="space-y-3">
            {events.map((event) => {
              const cfg = PERSON_CONFIG[event.person];
              return (
                <li
                  key={event.id}
                  className={[
                    "rounded-xl p-3 border",
                    cfg.bgLight,
                    cfg.bgDark,
                    !event.confirmed
                      ? "border-dashed " + cfg.border
                      : "border-transparent",
                  ].join(" ")}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{event.emoji}</span>
                    <div>
                      <p
                        className={[
                          "text-sm font-semibold",
                          cfg.text,
                          cfg.textDark,
                        ].join(" ")}
                      >
                        {event.location}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        {event.description}
                      </p>
                    </div>
                    {!event.confirmed && (
                      <span className="ml-auto text-xs bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full font-medium">
                        Tentative
                      </span>
                    )}
                  </div>
                  {event.transport && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 ml-8">
                      Arrival:{" "}
                      {TRANSPORT_LABEL[event.transport] ?? event.transport}
                    </p>
                  )}
                  <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1 ml-8 capitalize">
                    {cfg.label}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
