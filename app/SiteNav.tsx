"use client";

import Image from "./components/StaticImage";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/work/", path: "/work", label: "Work" },
  { href: "/services/", path: "/services", label: "Services" },
  { href: "/organizations/", path: "/organizations", label: "Organizations" },
  { href: "/booking-suite/", path: "/booking-suite", label: "Booking Demo" },
  { href: "/studio/", path: "/studio", label: "Studio" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);
  const normalizedPathname = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const isProjectPage = normalizedPathname === "/start-a-project";

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const focusable = Array.from(mobileNavigationRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.body.classList.add("mobile-menu-open");
    window.addEventListener("keydown", closeOnEscape);
    mobileNavigationRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    const menuButton = menuButtonRef.current;
    return () => {
      document.body.classList.remove("mobile-menu-open");
      window.removeEventListener("keydown", closeOnEscape);
      menuButton?.focus();
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
    <a className="skip-link" href="#page-content" onClick={(event) => {
      const heading = document.querySelector<HTMLElement>("main h1");
      if (!heading) return;
      event.preventDefault();
      heading.tabIndex = -1;
      heading.focus();
      heading.scrollIntoView({ block: "start" });
    }}>Skip to content</a>
    <nav className={`site-nav${open ? " menu-is-open" : ""}`} aria-label="Primary navigation">
      <a className="wordmark" href="/" aria-label="Couture House home">
        <Image className="nav-logo" src="/brand/footer-logo.png" alt="" width={267} height={244} sizes="92px" priority unoptimized />
        <span className="wordmark-copy">Digital atelier<small>Beauty / Culture / Business</small></span>
      </a>
      <div className="nav-links">
        {links.map((link) => <a href={link.href} aria-current={normalizedPathname === link.path ? "page" : undefined} key={link.href}>{link.label}</a>)}
      </div>
      <div className="nav-actions">
        {isProjectPage ? (
          <a className="nav-cta magnetic" href="#project-form">Contact the studio <ArrowDown aria-hidden="true" /></a>
        ) : (
          <a className="nav-cta magnetic" href="/start-a-project/">Start a project <ArrowUpRight aria-hidden="true" /></a>
        )}
        <button ref={menuButtonRef} className="nav-menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((current) => !current)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <div ref={mobileNavigationRef} className="mobile-navigation" id="mobile-navigation" aria-hidden={!open}>
        <span className="mobile-navigation-kicker">Couture House / Explore</span>
        <div className="mobile-navigation-links">
          <a href="/" aria-current={normalizedPathname === "/" ? "page" : undefined} onClick={() => setOpen(false)}><span>00</span>Home<ArrowUpRight aria-hidden="true" /></a>
          {links.map((link, index) => <a href={link.href} aria-current={normalizedPathname === link.path ? "page" : undefined} onClick={() => setOpen(false)} key={link.href}><span>0{index + 1}</span>{link.label}<ArrowUpRight aria-hidden="true" /></a>)}
          <a href="/start-a-project/" aria-current={isProjectPage ? "page" : undefined} onClick={() => setOpen(false)}><span>0{links.length + 1}</span>Start a project<ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="mobile-navigation-foot">
          <p>Digital worlds for hair, beauty, culture and ambitious businesses.</p>
          <a href="https://www.instagram.com/couturehouse.co/" target="_blank" rel="noreferrer">Instagram<ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </nav>
    <span id="page-content" tabIndex={-1} />
    </>
  );
}
