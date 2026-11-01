import Image from "next/image";
import { PhoneCall } from "lucide-react";
import BookDemo from "../BookDemo";
import HeroLive from "./HeroLive";

// Intelox leads: it is our own platform, white-labelled for Australia, so it is the name that says
// most about what we do. Kept in step with app/lib/work.ts, except Hero Motors, which is a client
// without a case study on /work yet.
const CLIENTS = [
  { name: "Intelox" },
  { name: "MIM", icon: "/mim_icon.png" },
  { name: "Stranger Meet", icon: "/stranger_icon.jpg" },
  { name: "PYS", icon: "/pys_icon.png" },
  { name: "Hero Motors" },
  { name: "MLV Enterprises" },
  { name: "Green Access" },
];

export default function Hero() {
  return (
    <section className="hero dark" id="top" aria-labelledby="hero-title">
      <div className="hero-bg" />
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="pill">One connected system, first lead to final invoice</span>
            {/* the motto is the headline: it is the brand's one line, so it leads the site */}
            <h1 className="h1" id="hero-title">
              <span className="line grad">We automate.</span>
              <span className="line accent-text">You elevate.</span>
            </h1>
            <p className="lead">
              From finding your next customer to managing your entire business, LazyRabbit connects
              the people, processes, applications and AI agents that make a business run smarter.
            </p>
            <div className="hero-ctas">
              <BookDemo className="btn btn-primary btn-lg" label="Book a free demo" />
              <a className="btn btn-ghost btn-lg" href="#demo"><PhoneCall size={17} strokeWidth={2} aria-hidden /> Hear a live call</a>
            </div>
            <div className="hero-trust">
              <div className="faces" aria-hidden="true">
                {CLIENTS.filter((c) => c.icon).map((c) => (
                  <span key={c.name}><Image src={c.icon!} alt="" width={34} height={34} /></span>
                ))}
                <span>+47</span>
              </div>
              <div>Trusted by <b>50+ businesses</b> across India</div>
            </div>
          </div>
          <HeroLive />
        </div>
      </div>

      <div className="logos">
        <p>Teams we’ve built for</p>
        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((copy) =>
              CLIENTS.map((c) => (
                <span key={`${copy}-${c.name}`} aria-hidden={copy === 1 || undefined}>
                  {c.icon && <Image src={c.icon} alt="" width={26} height={26} />}
                  {c.name}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
