import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import BookDemo from "./BookDemo";
import MobileMenu from "./MobileMenu";
import ServiceIcon from "./ServiceIcon";
import { SERVICES } from "../lib/site";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-bar">
        <Link href="/" className="logo" aria-label="LazyRabbit home">
          <Image src="/logo.png" alt="" width={30} height={30} priority />
          <span>LazyRabbit</span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          <div className="nav-menu">
            <button type="button" aria-haspopup="true">Services <ChevronDown size={15} strokeWidth={2} aria-hidden /></button>
            <div className="nav-menu-panel">
              <ul>
                {SERVICES.map((s) => {
                  const inner = (
                    <>
                      <span className="mi"><ServiceIcon name={s.key} size={18} /></span>
                      <b>{s.label}</b>
                      <small>{s.note}</small>
                    </>
                  );
                  return <li key={s.href}>{"ext" in s ? <a href={s.href}>{inner}</a> : <Link href={s.href}>{inner}</Link>}</li>;
                })}
              </ul>
            </div>
          </div>
          <Link href="/#work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="nav-cta"><BookDemo className="btn btn-primary btn-sm" label="Book a demo" /></div>
        <MobileMenu />
      </div>
    </header>
  );
}
