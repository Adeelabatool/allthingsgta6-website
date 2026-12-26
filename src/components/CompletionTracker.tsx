import { useEffect, useState } from "react";
import { COMPLETION } from "@/data/completion";

const KEY = "atg6-completion-v1";
const TOTAL = COMPLETION.reduce((n, g) => n + g.items.length, 0);

/** The 35 requirements as a checklist. Ticks are kept in this browser only. */
export function CompletionTracker() {
  const [done, setDone] = useState<string[]>([]);
  const [canSave, setCanSave] = useState(true);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setDone(saved.filter((x): x is string => typeof x === "string"));
    } catch {
      setCanSave(false);
    }
  }, []);

  const store = (next: string[]) => {
    setDone(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      setCanSave(false);
    }
  };
  const toggle = (id: string) =>
    store(done.includes(id) ? done.filter((d) => d !== id) : [...done, id]);

  return (
    <div className="mt-5">
      <div className="surface p-4">
        <div className="flex items-center justify-between gap-4">
          <p className="font-bold" aria-live="polite">
            {done.length} of {TOTAL} requirements done
          </p>
          {done.length ? (
            <button
              type="button"
              onClick={() => store([])}
              className="text-sm text-muted-foreground underline hover:text-foreground"
            >
              Clear all
            </button>
          ) : null}
        </div>
        <div className="mt-3 h-2 rounded-full bg-secondary overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-[width]"
            style={{ width: `${(done.length / TOTAL) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {canSave
            ? "Your ticks stay in this browser, so you can come back to them."
            : "This browser blocks saving, so your ticks will reset when you leave."}
        </p>
      </div>
      {COMPLETION.map((g) => (
        <fieldset key={g.name} className="mt-6">
          <legend className="font-extrabold text-lg">
            {g.name}{" "}
            <span className="text-sm font-semibold text-muted-foreground">
              {g.items.filter((i) => done.includes(i.id)).length}/{g.items.length}
            </span>
          </legend>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {g.items.map((i) => {
              const on = done.includes(i.id);
              return (
                <li key={i.id}>
                  <label
                    className={`surface flex h-full cursor-pointer items-start gap-3 p-3.5 ${on ? "border-accent/60" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => toggle(i.id)}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
                    />
                    <span>
                      <span
                        className={`block font-semibold leading-snug ${on ? "text-muted-foreground line-through" : ""}`}
                      >
                        {i.name}
                      </span>
                      <span className="text-sm text-muted-foreground">{i.need}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      ))}
    </div>
  );
}
