"use client";

import { useState } from "react";
import { CalendarGrid } from "@/components/CalendarGrid";
import { Timeline } from "@/components/Timeline";
import { Legend } from "@/components/Legend";

type View = "both" | "calendar" | "timeline";

const VIEWS: { id: View; label: string }[] = [
  { id: "timeline", label: "Timeline" },
  { id: "calendar", label: "Calendar" },
  { id: "both", label: "Both" },
];

export default function Home() {
  const [view, setView] = useState<View>("both");

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            April 2026 Trips 🗺️
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base">
            Morocco · Barcelona · French Riviera
          </p>
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 rounded-xl p-1 w-fit">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className={[
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
                view === v.id
                  ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300",
              ].join(" ")}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* Views */}
        <div className="space-y-8">
          {(view === "both" || view === "timeline") && (
            <section>
              <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200 mb-3">
                Timeline View
              </h2>
              <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-700/60 shadow-sm p-4 sm:p-6">
                <Timeline />
              </div>
            </section>
          )}

          {(view === "both" || view === "calendar") && (
            <section>
              <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200 mb-3">
                April Calendar
                <span className="ml-2 text-sm font-normal text-zinc-400 dark:text-zinc-500">
                  — click a day for details
                </span>
              </h2>
              <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-700/60 shadow-sm p-4 sm:p-6">
                <CalendarGrid />
              </div>
            </section>
          )}
        </div>

        {/* Legend */}
        <Legend />

        {/* Trip summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-900/20 p-4">
            <div className="text-2xl mb-1">🐪</div>
            <h2 className="font-bold text-teal-800 dark:text-teal-200 text-sm">
              Saleena — Morocco
            </h2>
            <p className="text-xs text-teal-700 dark:text-teal-300 mt-1 leading-relaxed">
              Apr 20: Land in Casablanca
              <br />
              Apr 21: Train → Marrakech
              <br />
              Apr 21–24: Sahara Desert
              <br />
              Apr 24: Return to Casablanca
              <br />
              <span className="opacity-70">Apr 25: Fly → Nice (?)</span>
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/20 p-4">
            <div className="text-2xl mb-1">🎶</div>
            <h2 className="font-bold text-rose-800 dark:text-rose-200 text-sm">
              Claire — Barcelona
            </h2>
            <p className="text-xs text-rose-700 dark:text-rose-300 mt-1 leading-relaxed">
              <span className="opacity-70">~Apr 22: Arrive Barcelona (?)</span>
              <br />
              Apr 24: Rufus Du Sol concert 🎵
              <br />
              <span className="opacity-70">Apr 25: Barcelona → Nice (?)</span>
            </p>
          </div>

          <div className="rounded-2xl border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-900/20 p-4">
            <div className="text-2xl mb-1">🌊</div>
            <h2 className="font-bold text-violet-800 dark:text-violet-200 text-sm">
              Together — French Riviera
            </h2>
            <p className="text-xs text-violet-700 dark:text-violet-300 mt-1 leading-relaxed">
              <span className="opacity-70">Apr 25: Meet in Nice (?)</span>
              <br />
              <span className="opacity-70">
                Apr 25–28: Riviera by train (?)
              </span>
              <br />
              <span className="opacity-70">Far as Monaco (?)</span>
            </p>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-xs text-zinc-400 dark:text-zinc-600 text-center pb-4">
          Events marked with <strong>?</strong> are tentative / not yet confirmed.
        </p>
      </div>
    </main>
  );
}
