"use client";

import { useEffect, useState } from "react";
import { cta, nav, navDropdowns } from "@/content/site";
import { Close, Menu } from "./icons";
import { NavDropdown } from "./NavDropdown";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-nav ${scrolled || open ? "is-solid" : ""}`}>
      <nav aria-label="Primary" className="wrap-wide site-nav-bar">
        <a href="#top" className="wordmark" aria-label="Alma, back to top">
          Alma
        </a>

        <ul className="nav-menu hidden md:flex">
          {nav.map((item) => {
            const panel = navDropdowns.enabled
              ? navDropdowns.panels[item.href]
              : undefined;
            return (
              <li key={item.href}>
                {panel ? (
                  <NavDropdown
                    label={item.label}
                    href={item.href}
                    links={panel}
                  />
                ) : (
                  <a href={item.href} className="nav-link">
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          <a
            href="#library"
            className="btn btn-outline btn-sm hidden md:inline-flex"
          >
            Library
          </a>
          <a href={cta.href} className="btn btn-primary btn-sm">
            {cta.label}
          </a>
          <button
            type="button"
            className="nav-toggle md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <Close className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="mobile-menu md:hidden">
        <ul className="wrap pb-6 pt-2">
          {nav.map((item) => (
            <li key={item.href} className="rule">
              <a
                href={item.href}
                className="block py-4 text-[1.15rem]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href={cta.href}
              className="btn btn-primary w-full"
              onClick={() => setOpen(false)}
            >
              {cta.label}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
