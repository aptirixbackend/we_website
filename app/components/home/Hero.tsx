import Image from "next/image";
import { PhoneCall } from "lucide-react";
import BookDemo from "../BookDemo";
import HeroLive from "./HeroLive";

const CLIENTS = [
  { name: "MIM", icon: "/mim_icon.png" },
  { name: "Stranger Meet", icon: "/stranger_icon.jpg" },
  { name: "PYS", icon: "/pys_icon.png" },
  { name: "Shivay Interior Decor" },
  { name: "MLV Enterprises" },
  { name: "Green Access" },
  { name: "ClinicCall AI" },
  { name: "Placement Portal" },
];

export default function Hero() {
  return (
    <section className="hero dark" id="top" aria-labelledby="hero-title">
      <div className="hero-bg" />
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="pill">Voice agents now speak 6 Indian languages</span>
            <h1 className="h1" id="hero-title">
              <span className="line grad">Your business,</span>
              <span className="line accent-text">running itself.</span>
            </h1>
            <p className="lead">
              We design AI voice agents, chatbots, and automations that handle the repetitive work, 24/7,
              for a fraction of the cost of hiring.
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
