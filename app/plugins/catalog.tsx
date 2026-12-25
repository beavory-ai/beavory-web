"use client";

import Link from "next/link";
import { useState } from "react";
import { PLUGINS } from "@/lib/plugins";

const CATEGORIES = ["All", ...new Set(PLUGINS.map(({ category }) => category))];

function PluginCard({ item }: { item: typeof PLUGINS[number] }) {
  const [copy, setCopy] = useState("Copy");
  const { id, title, plugin, description, version, category, icon, guide, extra } = item;
  const command = `npm install @beavory/${id}@${version}${extra ?? ""}`;

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(command);
      setCopy("Copied");
    } catch {
      setCopy("Select text to copy");
    }
  }

  return (
    <li id={id} className="flex scroll-mt-3 target:border-accent min-w-0 flex-col border border-fg/15 bg-surface rounded-xl p-5 transition-colors hover:border-fg/35 sm:p-6">
      <div className="mb-6 flex items-center justify-between">
        <svg aria-hidden viewBox="0 0 16 16" className="size-8 fill-accent" shapeRendering="crispEdges">
          <path d={icon} fillRule="evenodd" />
        </svg>
        <span className="text-[11px] uppercase tracking-widest text-[var(--bv-muted)]">{category}</span>
      </div>
      <div className="flex flex-wrap items-center gap-x-3">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <span className="text-xs text-accent">v{version}</span>
      </div>
      <p className="mt-1 text-xs text-[var(--bv-muted)]">{plugin}</p>
      <p className="mt-3 mb-6 text-sm leading-6 text-[var(--bv-muted)]">{description}</p>
      <button
        type="button"
        aria-label={`Copy install command for ${title}`}
        onClick={copyInstall}
        onBlur={() => setCopy("Copy")}
        className="mt-auto flex min-h-20 cursor-pointer flex-wrap items-center justify-between gap-2 rounded-lg bg-[var(--bv-code)] text-[var(--bv-code-text)] p-3 text-left text-xs hover:underline"
      >
        <code className="min-w-0 flex-1 leading-5 wrap-anywhere select-all">{command}</code>
        <span aria-live="polite" className="text-[var(--bv-code-value)]">{copy}</span>
      </button>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <Link href={guide} aria-label={`${title} setup guide`} className="hover:text-accent">Setup guide ↗</Link>
        <a
          href={`https://registry.npmjs.org/@beavory/${id}/-/${id}-${version}.tgz`}
          aria-label={`Download ${title} ${version} .tgz`}
          className="rounded-lg border border-fg/30 px-3 py-2 hover:border-accent hover:text-accent"
        >
          ↓ Download .tgz
        </a>
      </div>
    </li>
  );
}

export default function Catalog() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matches = PLUGINS.filter((item) =>
    (category === "All" || item.category === category) &&
    `${item.title} ${item.plugin} @beavory/${item.id} ${item.category} ${item.description}`.toLowerCase().includes(search)
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-5 border-y border-fg/20 py-5">
        <div role="group" aria-label="Filter plugins" className="flex flex-wrap gap-2">
          {CATEGORIES.map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className="cursor-pointer px-3 py-2 text-xs rounded-lg text-fg hover:bg-surface aria-pressed:bg-[var(--bv-brand)] aria-pressed:text-[var(--bv-on-brand)]"
            >
              {name}
            </button>
          ))}
        </div>
        <input
          aria-label="Search plugins"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search plugins..."
          className="w-full border rounded-lg border-[var(--bv-border-strong)] px-4 py-3 text-sm outline-accent sm:w-64"
        />
      </div>
      <p role="status" className="mb-5 text-xs text-[var(--bv-muted)]">
        {matches.length === 1 ? "1 plugin" : `${matches.length} plugins`}
      </p>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {matches.map((item) => <PluginCard key={item.id} item={item} />)}
      </ul>
      {matches.length === 0 && (
        <div className="py-10 text-center">
          <p>No matching plugins.</p>
          <button className="mt-4 cursor-pointer text-sm text-accent" onClick={() => { setCategory("All"); setQuery(""); }}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
