import { PERSON_CONFIG } from "@/lib/trips";

export function Legend() {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      {(Object.entries(PERSON_CONFIG) as [keyof typeof PERSON_CONFIG, typeof PERSON_CONFIG[keyof typeof PERSON_CONFIG]][]).map(
        ([key, cfg]) => (
          <div key={key} className="flex items-center gap-2">
            <span
              className={`w-3 h-3 rounded-full inline-block ${cfg.bg}`}
            />
            <span className="text-sm text-zinc-700 dark:text-zinc-300">
              {cfg.label}
            </span>
          </div>
        )
      )}
      <div className="flex items-center gap-2">
        <span className="inline-block w-8 h-3 rounded border border-dashed border-yellow-300/80" />
        <span className="text-sm text-zinc-500 dark:text-zinc-400">Tentative</span>
      </div>
    </div>
  );
}
