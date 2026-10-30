import Image from "next/image";

// Shipped client work. "wide" cards span two columns, so three rows fill a four-column grid.
const WORK = [
  { name: "MIM", tag: "Dating platform · Web and mobile", img: "/MIM.png", wide: true },
  { name: "Stranger Meet", tag: "Events and social · Mobile app", img: "/stranger_meet.png" },
  { name: "PYS", tag: "Sports venue booking · Mobile app", img: "/app_pys.png" },
  { name: "ClinicCall AI", tag: "AI receptionist · Healthcare", img: "/work/clinicall-card.jpg" },
  { name: "Placement Portal", tag: "Training and placements · Web platform", img: "/work/placement-card.jpg" },
  { name: "Shivay Interior Decor", tag: "Interior design studio · Website", img: "/syd.png", wide: true },
  { name: "MLV Enterprises", tag: "Smart locks and security · Website", img: "/mlv.png", wide: true, pos: "center top" },
  { name: "Green Access", tag: "Tax and registrations · Website", img: "/green_access.png", wide: true },
];

export default function Work() {
  return (
    <section className="section light" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="pill" data-reveal>Our work</span>
          <h2 className="h2 grad" id="work-title" data-split>Products we’ve shipped.</h2>
          <p className="lead" data-reveal>From AI agents to the websites and apps around them, built for teams across India.</p>
        </div>
        <div className="work-grid">
          {WORK.map((w) => (
            <article className={`card work-card${w.wide ? " wide" : ""}`} key={w.name} data-reveal>
              <div className="work-shot">
                <Image src={w.img} alt={`${w.name}: ${w.tag}`} style={w.pos ? { objectPosition: w.pos } : undefined} fill sizes={w.wide ? "(max-width: 560px) 100vw, (max-width: 1024px) 100vw, 600px" : "(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 300px"} />
              </div>
              <div className="work-meta"><b>{w.name}</b><span>{w.tag}</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
