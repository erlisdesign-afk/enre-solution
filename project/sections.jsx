/* Home page sections. Shared chrome (Nav/Footer/Marquee/CTAStrip) lives in chrome.jsx. */

const Pill = ({ children }) => <span className="svc__tag">{children}</span>;

/* ------------------------------------------------------------ Hero (home) */
function HomeHero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero__grid">
          <div className="hero__lead">
            <span className="eyebrow">FLORIDA · CGC1536878 · CCC1337466</span>
            <h1>
              One company. <br />
              <span className="it">One</span> point of contact. <br />
              <span className="stroke">Total</span> accountability.
            </h1>
            <p className="hero__sub">
              Erne Solution is a Florida-licensed general contractor and roofing studio led by Ernesto Carbonell — civil engineer with 10+ years of construction management and direct project execution across residential and commercial sectors.
            </p>
            <div className="hero__cta">
              <a className="btn btn-primary" href="contact.html">Request free estimate <Arrow /></a>
              <a className="btn btn-secondary" href="portfolio.html">See selected projects</a>
            </div>
            <div className="hero__meta">
              <div className="item"><div className="k">Principal</div><div className="v">Ernesto Carbonell, B.Sc. Civil Eng.</div></div>
              <div className="item"><div className="k">Disciplines</div><div className="v">General contracting + Roofing</div></div>
              <div className="item"><div className="k">Coverage</div><div className="v">Florida statewide · EN / ES</div></div>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div className="hero__badge"><span className="pulse" /> Bilingual EN / ES · Statewide</div>
            <figure className="hero__media">
              <img src="images/projects/addition-1.jpg" alt="Palmetto second-story addition" />
              <figcaption className="hero__media-caption">
                <span>SELECTED PROJECT<br/>Palmetto · 2,667 SF second-story addition</span>
                <span className="idx">01</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Stats — real numbers only */
function HomeStats() {
  const data = [
    { n: "10", s: "+", l: "Years experience",   sub: "Construction mgmt & execution" },
    { n: "2",  s: "",  l: "Active FL licenses", sub: "CGC1536878 · CCC1337466" },
    { n: "1",  s: "",  l: "Point of contact",   sub: "Direct line to the principal" },
    { n: "EN", s: "·ES", l: "Bilingual service", sub: "Across all of Florida" },
  ];
  return (
    <section className="stats">
      <div className="wrap">
        <div className="stats__grid">
          {data.map((d) => (
            <div className="stats__item" key={d.l}>
              <div className="stats__num tab">{d.n}<span className="suffix">{d.s}</span></div>
              <div className="stats__label">{d.l}</div>
              <div className="stats__sub">{d.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Services — GC + Roofing */
function HomeServices() {
  const items = [
    { idx: "GC / 01", title: "Residential new construction", desc: "Every phase of new home construction — pre-construction planning, permitting, and final delivery — with quality, efficiency, and full code compliance.", tags: ["Single-family", "Custom homes", "Permitting"] },
    { idx: "GC / 02", title: "Residential additions", desc: "Seamless home additions that enhance space, functionality, and value — integrated perfectly with the existing structure.", tags: ["Second story", "ADU", "Master suites"] },
    { idx: "GC / 03", title: "Residential remodeling", desc: "High-quality renovations across kitchens, baths, flooring, lighting, and interior / exterior painting. Modern living standards, fully permitted.", tags: ["Kitchen", "Bath", "Flooring"] },
    { idx: "GC / 04", title: "Commercial new construction", desc: "Ground-up commercial projects with focus on efficiency, coordination, and compliance — meeting timelines and business objectives.", tags: ["Ground-up", "Coordination", "Compliance"] },
    { idx: "GC / 05", title: "Commercial remodeling", desc: "Upgrade and reconfigure commercial spaces to improve functionality, aesthetics, and operations — with minimal disruption to tenants.", tags: ["TIs", "Retail", "Office"] },
    { idx: "RF / 06", title: "Roofing contracting", desc: "Replacements, repairs, and scheduled maintenance under CCC1337466. Roofing for new construction, code-compliant and long-term durable.", tags: ["Replacements", "Repairs", "Maintenance"], feature: true },
  ];
  return (
    <section className="section section--bg" id="services">
      <div className="wrap">
        <div className="section__head">
          <div>
            <span className="eyebrow">CAPABILITIES</span>
            <h2 style={{ marginTop: 16 }}>Two licenses. Every scope under one roof.</h2>
          </div>
          <p className="h-lead">
            We hold both general-contracting and certified roofing licenses in Florida — which means residential, commercial, and roofing work all run through the same accountable team. No subcontractor shuffle, no finger-pointing.
          </p>
        </div>
        <div className="services__grid">
          {items.map((s) => (
            <a key={s.title} href="services.html" className={"svc" + (s.feature ? " svc--feature" : "")}>
              <div className="svc__idx">{s.idx}</div>
              <span className="svc__arrow">↗</span>
              <h3 className="svc__title">{s.title}</h3>
              <p className="svc__desc">{s.desc}</p>
              <div className="svc__tags">{s.tags.map(t => <Pill key={t}>{t}</Pill>)}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ The Model */
function HomeModel() {
  return (
    <section className="section process">
      <div className="wrap">
        <div className="section__head">
          <div>
            <span className="eyebrow dark">THE MODEL</span>
            <h2 style={{ marginTop: 16, color: "var(--paper)" }}>One company. One point of contact. Total accountability.</h2>
          </div>
          <p className="h-lead">
            Every project is managed under a single, streamlined system led by Erne Solution. From permitting and scheduling to procurement and quality control, every phase is tightly coordinated while licensed trade partners execute the work under direct oversight.
          </p>
        </div>
        <div className="process__list">
          {[
            { num: "M / 01", t: "Single system", c: "Permits, scheduling, procurement and QC all run through one coordinated system — no confusion, no chasing multiple contractors." },
            { num: "M / 02", t: "Direct oversight", c: "Licensed trade partners execute the work under the principal's direct oversight. Every trade vetted and accountable." },
            { num: "M / 03", t: "Clear communication", c: "One number, one PM, one email thread. Faster decisions, consistent execution, no finger-pointing between trades." },
            { num: "M / 04", t: "Statewide control", c: "Same level of control, precision, and professional management — regardless of project size or where in Florida it lives." },
          ].map((s) => (
            <div className="process__step" key={s.num}>
              <span className="num">{s.num}</span>
              <div className="title">{s.t}</div>
              <div className="copy">{s.c}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Selected Projects */
function HomeProjects() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section__head">
          <div>
            <span className="eyebrow">SELECTED PROJECT / 01</span>
            <h2 style={{ marginTop: 16 }}>A closer look at how we execute.</h2>
          </div>
          <p className="h-lead">
            Each project reflects disciplined coordination, precise execution, and full accountability from concept through completion — delivering results that meet both structural and financial expectations.
          </p>
        </div>
        <article className="proj">
          <div className="proj__media">
            <span className="proj__media-tag">Residential · Addition</span>
            <img src="images/projects/addition-1.jpg" alt="Palmetto second-story addition" />
          </div>
          <div className="proj__body">
            <div className="proj__idx">→ 01 / Residential</div>
            <h3 className="proj__title">Palmetto second-story addition</h3>
            <p className="proj__desc">
              Hurricane-impacted home in a flood zone, elevated with a new second floor for all primary living areas. First level converted to non-habitable flood-compliant space; ~2,667 SF of new conditioned area delivered under current wind and flood code.
            </p>
            <div className="proj__facts">
              <div><div className="k">Location</div><div className="v">Palmetto, FL</div></div>
              <div><div className="k">Type</div><div className="v">Residential</div></div>
              <div><div className="k">Duration</div><div className="v">5 months</div></div>
            </div>
            <a className="proj__link" href="portfolio-palmetto-second-story.html">Read full case study <Arrow /></a>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Quote (generic, no fake numbers) */
function HomeQuote() {
  return (
    <section className="quote">
      <div className="wrap quote__inner">
        <div>
          <span className="eyebrow">THE STANDARD WE WORK TO</span>
          <p className="quote__big" style={{ marginTop: 20 }}>
            <span className="mark">"</span>Disciplined coordination. <em>Precise</em> execution. Full accountability from concept through completion.<span className="mark">"</span>
          </p>
          <div className="quote__meta" style={{ marginTop: 40 }}>
            <div className="quote__avatar">EC</div>
            <div>
              <div className="quote__author">Ernesto Carbonell</div>
              <div className="quote__role">Principal · CGC1536878 · CCC1337466</div>
            </div>
          </div>
        </div>
        <div className="quote__list">
          {[
            { q: "Permits, structural engineering and contract management — all handled by the principal directly. No middleman.", a: "Direct oversight" },
            { q: "AutoCAD and SketchUp used as support tools to enhance coordination, visualization, and project efficiency.", a: "Modern tooling" },
            { q: "Fluent in English and Spanish. We serve a diverse client base across Florida with clear, direct communication.", a: "Bilingual service" },
          ].map((c) => (
            <div className="quote__card" key={c.a}>
              <p>{c.q}</p>
              <div className="author">{c.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, {
  Pill, HomeHero, HomeStats, HomeServices, HomeModel, HomeProjects, HomeQuote
});
