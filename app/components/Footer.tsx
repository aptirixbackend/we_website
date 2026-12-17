import Link from "next/link";
import Image from "next/image";
import { CONTACT, SERVICES } from "../lib/site";

export default function Footer() {
  return (
    <footer className="site dark">
      <div className="wrap">
        <div className="foot-cols">
          <div className="foot-about">
            <Link href="/" className="logo">
              <Image src="/logo.png" alt="" width={30} height={30} />
              <span>LazyRabbit</span>
            </Link>
            <p>AI voice agents, chatbots and automations that quietly run the busywork, so your team can focus on the work that matters.</p>
            <p>
              <a href="https://www.penibo.com" target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>Penibo</a> is a product and brand of LazyRabbit Technologies Private Limited.
            </p>
          </div>
          <div className="foot-col">
            <h3>Services</h3>
            {SERVICES.map((s) => ("ext" in s ? <a key={s.href} href={s.href}>{s.label}</a> : <Link key={s.href} href={s.href}>{s.label}</Link>))}
          </div>
          <div className="foot-col">
            <h3>Company</h3>
            <Link href="/about">About</Link>
            <Link href="/#work">Our work</Link>
            <Link href="/#how">How we work</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="foot-col">
            <h3>Get in touch</h3>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
            <address>{CONTACT.address}</address>
          </div>
        </div>
        <div className="foot-row">
          <span>© 2026 LazyRabbit. We automate. You elevate.</span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
