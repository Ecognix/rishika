"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Arrow } from "./Icons";
import Brand from "./Brand";

const links = [
  ["/", "Home"],
  ["/studio", "The studio"],
  ["/projects", "Selected work"],
  ["/services", "Interior Services"],
  ["/contact", "Commission a space"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className={`header ${open ? "menu-open" : ""}`}>
        <div className="wrap header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link href="/studio">The studio</Link>
            <Link href="/projects">Selected work</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="header-right">
            <Link className="header-contact" href="/contact">
              Commission a space <Arrow />
            </Link>
            <button
              className={`menu-toggle ${open ? "is-open" : ""}`}
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="menu-panel" id="site-menu">
          <div className="wrap menu-inner">
            <div className="menu-caption">
              BESPOKE INTERIORS · SPATIAL STYLING · GUWAHATI <span>—</span>
            </div>
            <nav aria-label="Main navigation">
              {links.map(([href, label], i) => (
                <Link key={href} href={href} onClick={() => setOpen(false)}>
                  <small>0{i + 1}</small>
                  <span>{label}</span>
                  <Arrow />
                </Link>
              ))}
            </nav>
            <div className="menu-cta-wrap">
              <Link className="menu-cta-button" href="/contact" onClick={() => setOpen(false)}>
                <span>Commission a space</span>
                <Arrow />
              </Link>
            </div>
            <div className="menu-bottom">
              <p>
                CURATED LIVING.<br />
                TIMELESS INTERIOR ARTISTRY.
              </p>
              <Link href="/contact" onClick={() => setOpen(false)}>
                CONNECT WITH RISHIKA <Arrow />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
