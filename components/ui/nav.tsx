"use client";

import { ThemeSwitch } from "fumadocs-ui/layouts/shared/slots/theme-switch";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PRODUCTS } from "@/lib/products";
import { GITHUB } from "@/lib/site";
import { Wordmark } from "./logo";

function ProductMenu() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <div className="product-menu" ref={menu}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}>
      <button type="button" ref={button} aria-expanded={open} aria-controls="products"
        onClick={() => {
          button.current?.focus();
          setOpen(!open);
        }}>
        Product
        <svg aria-hidden width="12" height="12" viewBox="0 0 12 12">
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <div id="products" hidden={!open}>
        {PRODUCTS.map(({ name, description, href }) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>
            {name} <span aria-hidden>→</span>
            <small>{description}</small>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Nav() {
  return (
    <header className="bv-nav">
      <nav aria-label="Main">
        <Link href="/" aria-label="Beavory home"><Wordmark /></Link>
        <ProductMenu />
        <Link href="/plugins">Plugins</Link>
        <Link href="/docs">Docs</Link>
        <a href={GITHUB} aria-label="GitHub"><span>GitHub </span>↗</a>
        <ThemeSwitch mode="light-dark-system" />
      </nav>
    </header>
  );
}
