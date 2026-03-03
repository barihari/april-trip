"use client";

import { useRef } from "react";
import { TripEvent } from "@/lib/types";
import { PERSON_CONFIG } from "@/lib/trips";

interface EventPillProps {
  event: TripEvent;
  compact?: boolean;
  onClick?: (rect: DOMRect) => void;
}

export function EventPill({ event, compact = false, onClick }: EventPillProps) {
  const cfg = PERSON_CONFIG[event.person];
  const ref = useRef<HTMLSpanElement>(null);

  return (
    <span
      ref={ref}
      role={onClick ? "button" : undefined}
      onPointerDown={onClick ? (e) => e.stopPropagation() : undefined}
      onClick={
        onClick
          ? (e) => {
              e.stopPropagation();
              if (ref.current) onClick(ref.current.getBoundingClientRect());
            }
          : undefined
      }
      className={[
        "inline-flex items-center gap-1 rounded-full text-xs font-medium leading-tight",
        compact ? "px-1.5 py-0.5" : "px-2 py-1",
        cfg.pill,
        !event.confirmed ? "opacity-70 border border-dashed border-white/60" : "",
        onClick ? "cursor-pointer hover:brightness-110 active:scale-95 transition-all" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      title={onClick ? undefined : event.description}
    >
      {event.emoji && <span>{event.emoji}</span>}
      {!compact && (
        <span className="truncate max-w-[120px]">{event.location}</span>
      )}
      {!event.confirmed && (
        <span className="opacity-80 text-[10px]">?</span>
      )}
    </span>
  );
}
