"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import BookDemo from "./BookDemo";
import ServiceIcon from "./ServiceIcon";
import { SERVICES } from "../lib/site";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    if (open) window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button type="button" className="mobtn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={21} /></button>
      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mm-head">
            <Link href="/" className="logo" onClick={close}>
              <Image src="/logo.png" alt="" width={28} height={28} />
              <span>LazyRabbit</span>
            </Link>
            <button type="button" className="mobtn" style={{ display: "inline-flex", margin: 0 }} aria-label="Close menu" onClick={close} autoFocus><X size={20} /></button>
          </div>
          <nav className="mm-links" aria-label="Main">
            <Link href="/" onClick={close}>Home</Link>
            <Link href="/#work" onClick={close}>Work</Link>
            <Link href="/about" onClick={close}>About</Link>
            <Link href="/contact" onClick={close}>Contact</Link>
          </nav>
          <p className="mm-section">Services</p>
          <div className="mm-sub">
            {SERVICES.map((s) =>
              "ext" in s ? (
                <a key={s.href} href={s.href} onClick={close}><ServiceIcon name={s.key} size={19} className="mi" />{s.label}</a>
              ) : (
                <Link key={s.href} href={s.href} onClick={close}><ServiceIcon name={s.key} size={19} className="mi" />{s.label}</Link>
              )
            )}
          </div>
          <div className="mm-cta"><BookDemo className="btn btn-primary btn-lg" label="Book a free demo" /></div>
        </div>
      )}
    </>
  );
}
