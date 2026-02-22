"use client";

import Link from "next/link";
import { useState } from "react";

import Container from "@/app/components/Container";

const navItems = [
  { label: "Tjenester", href: "/tjenester" },
  { label: "Arbeider", href: "/cases" },
  { label: "Om oss", href: "/om-oss" },
  { label: "Aktuelt", href: "/aktuelt" },
  { label: "Karriere", href: "/karriere" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="pt-8">
      <Container className="flex items-center justify-between gap-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-stem-text"
        >
          Stem
        </Link>
        <nav className="hidden items-center gap-4 rounded-full bg-stem-pill px-6 py-2 text-sm text-stem-text/80 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-stem-text"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="relative md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="rounded-full bg-stem-pill px-4 py-2 text-sm text-stem-text/80 hover-soft"
          >
            Meny
          </button>
          {menuOpen ? (
            <div className="fixed inset-0 z-40">
              <button
                type="button"
                aria-label="Lukk meny"
                className="absolute inset-0 bg-stem-text/10 backdrop-blur-sm"
                onClick={() => setMenuOpen(false)}
              />
              <div className="absolute right-6 top-20 w-64 rounded-[8px] border border-stem-line bg-stem-bg/95 p-5 shadow-lg">
                <nav className="flex flex-col gap-3 text-sm text-stem-text/80">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="transition-colors hover:text-stem-text"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/kontakt"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full bg-stem-text px-4 py-2 text-center text-sm font-medium text-stem-bg hover-soft"
                  >
                    Kontakt
                  </Link>
                </nav>
              </div>
            </div>
          ) : null}
        </div>
        <Link
          href="/kontakt"
          className="hidden rounded-full bg-stem-text px-4 py-2 text-sm font-medium text-stem-bg shadow-sm hover-soft md:inline-flex"
        >
          Kontakt
        </Link>
      </Container>
    </header>
  );
}
