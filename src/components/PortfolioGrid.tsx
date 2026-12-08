"use client";

import { useState } from "react";
import { categories, projects } from "@/data/projects";
import { ProjectCard } from "./HomeSections";

export function PortfolioGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All Projects");
  const shown = active === "All Projects" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap justify-center gap-2">
        {categories.map((c) => {
          const count = c === "All Projects" ? projects.length : projects.filter((p) => p.category === c).length;
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                on
                  ? "border-navy bg-navy text-white"
                  : "border-slate-300 bg-white text-navy hover:border-brand hover:text-brand"
              }`}
            >
              {c} <span className={on ? "text-gold" : "text-ink/50"}>({count})</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </div>
  );
}
