"use client";

import { useId, useState } from "react";

type PanelLink = { href: string; label: string };

/**
 * A Harvey-style menu panel. The live navigation does not mount this while
 * `navDropdowns.enabled` is false. When it is on, a menu item with a panel
 * opens this list on hover, focus, or click.
 */
export function NavDropdown({
  label,
  href,
  links,
  onNavigate,
}: {
  label: string;
  href: string;
  links: PanelLink[];
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div
      className={`nav-drop ${open ? "is-open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="nav-link nav-drop-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <span className="nav-chevron" aria-hidden="true" />
      </button>
      <div id={panelId} className="nav-panel" hidden={!open}>
        <a href={href} className="nav-panel-link" onClick={onNavigate}>
          {label}
        </a>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-panel-link"
            onClick={onNavigate}
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
