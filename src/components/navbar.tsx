"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, personal } from "@/config/personal";

export function Navbar() {
  const pathname = usePathname();
  const active = pathname === "/" ? "home" : pathname.slice(1);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  return (
    <header className={`site-header ${active === "home" ? "over-hero" : ""}`}>
      <div className="nav-shell">
        <button id="menu-toggle" className="mobile-menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="main-navigation" className={`main-navigation ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <div className="nav-links">
            {navigation.map(({ id, label }) => <Link href={id === "home" ? "/" : `/${id}`} key={id} className={`nav-link ${active === id ? "active" : ""}`} aria-current={active === id ? "page" : undefined} onClick={close}>{label}</Link>)}
          </div>
          <div className="nav-actions"><Link className={`pill-link contact-link ${active === "contact" ? "active" : ""}`} href="/contact" aria-current={active === "contact" ? "page" : undefined} onClick={close}>Contact</Link><a className="pill-link resume-link" href={personal.resume} download><Download size={22} aria-hidden="true" />Resume</a></div>
        </nav>
      </div>
    </header>
  );
}
