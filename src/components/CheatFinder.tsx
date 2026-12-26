import { useState } from "react";
import { CHEATS, CHEAT_GROUPS, type CheatGroup } from "@/data/cheats";

/** Searchable cheat list. Every row is in the HTML, so it works without scripts too. */
export function CheatFinder() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<CheatGroup | "All">("All");
  const q = query.trim().toLowerCase();
  const rows = CHEATS.filter(
    (c) =>
      (group === "All" || c.group === group) &&
      (!q || `${c.name} ${c.unlock}`.toLowerCase().includes(q)),
  );
  return (
    <div className="mt-5">
      <label htmlFor="cheat-search" className="block text-sm font-semibold">
        Search by cheat or unlock
      </label>
      <input
        id="cheat-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ammo, tank, workouts..."
        className="mt-2 w-full rounded-lg border border-border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground"
      />
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
        {(["All", ...CHEAT_GROUPS] as const).map((g) => (
          <button
            key={g}
            type="button"
            aria-pressed={group === g}
            onClick={() => setGroup(g)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              group === g
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border text-foreground/80 hover:border-accent"
            }`}
          >
            {g}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        Showing {rows.length} of {CHEATS.length} cheats
      </p>
      <ul className="mt-3 grid gap-3">
        {rows.map((c) => (
          <li key={c.name} className="surface p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-bold">{c.name}</h3>
              <span className={`text-xs ${c.agreed ? "text-accent" : "text-sand"}`}>
                {c.agreed ? "Same code in both guides" : "One guide marks it unconfirmed"}
              </span>
            </div>
            <p
              className="mt-2 font-mono text-xl tracking-[0.25em] break-words"
              aria-label={c.code
                .split("")
                .map((a) => ({ "↑": "up", "↓": "down", "←": "left", "→": "right" })[a] ?? "")
                .join(", ")}
            >
              {c.code}
            </p>
            <p className="mt-2 text-sm text-foreground/85">
              <span className="text-muted-foreground">Unlock: </span>
              {c.unlock}
            </p>
          </li>
        ))}
      </ul>
      {rows.length === 0 ? (
        <p className="surface mt-3 p-4 text-foreground/85">
          No cheat matches that. Try a shorter word, or choose All.
        </p>
      ) : null}
    </div>
  );
}
