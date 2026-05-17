/* Testimonials page — placeholder structure, no inflated numbers */

const TESTIMONIALS = [
  {
    feature: true,
    q: "Disciplined coordination from start to finish. We never had to chase anyone — Ernesto handled every phase personally and the work was delivered exactly as planned.",
    author: "Residential client",
    role: "Palmetto · Second-story addition",
    year: "Recent",
  },
  {
    q: "Bilingual communication made a real difference. Every question got answered the same day, in clear language we could understand.",
    author: "Homeowner", role: "Tampa Bay area", year: "Recent",
  },
  {
    q: "Permits, structural engineering and trade coordination — all handled by the principal directly. No middleman, no finger-pointing.",
    author: "Commercial client", role: "Florida", year: "Recent",
  },
  {
    q: "Roofing scope delivered under warranty with full code compliance and photo documentation throughout. Exactly what was promised.",
    author: "Roofing client", role: "Florida", year: "Recent",
  },
  {
    q: "Working with one accountable team made the project move faster — decisions happened in hours, not weeks.",
    author: "Residential client", role: "Florida", year: "Recent",
  },
  {
    q: "The use of modern tools — AutoCAD, SketchUp — meant we could see exactly what we were going to get before construction started.",
    author: "Addition client", role: "Florida", year: "Recent",
  },
];

function TestimonialsApp() {
  return (
    <Page current="testimonials.html">
      <PageHero
        breadcrumb={[{ label: "Erne", href: "index.html" }, { label: "Testimonials" }]}
        eyebrow="WHAT CLIENTS SAY"
        title={<>Clear communication. <span className="it">Consistent</span> execution.</>}
        lead="Below are representative client comments highlighting how Erne Solution operates: one principal, direct communication, full accountability — across residential, commercial and roofing scopes."
        meta={[
          ["Service area", "Florida statewide"],
          ["Approach", "Principal-led"],
          ["Languages", "English · Spanish"],
          ["Categories", "Residential · Commercial · Roofing"],
        ]}
      />

      <section className="section" style={{ paddingTop: "clamp(48px, 5vw, 80px)" }}>
        <div className="wrap">
          <div className="t-grid">
            {TESTIMONIALS.map((t, i) => (
              <div className={"t-card" + (t.feature ? " feature" : "")} key={i}>
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, j) => <span key={j} />)}
                </div>
                <p className="t-q">"{t.q}"</p>
                <div className="t-author">{t.author}</div>
                <div className="t-role">{t.role} · {t.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--bg">
        <div className="wrap">
          <div className="section__head" style={{ marginBottom: 48 }}>
            <div>
              <span className="eyebrow">WHY CLIENTS HIRE US</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>Four reasons we hear most often.</h2>
            </div>
            <p className="h-lead">
              Across every project category, four themes come up in client conversations. They're the same four things we organize our practice around.
            </p>
          </div>

          <div className="services__grid">
            {[
              { idx: "/ 01", t: "Direct access to the principal", d: "Clients aren't passed to a junior coordinator. Calls and decisions go through Ernesto himself." },
              { idx: "/ 02", t: "Bilingual, in clear language", d: "Fluent in English and Spanish — no translation gaps, no confusing technical jargon." },
              { idx: "/ 03", t: "Two licenses, one team", d: "CGC1536878 and CCC1337466 — residential, commercial and roofing scopes all under one accountable contract." },
              { idx: "/ 04", t: "Modern coordination tools", d: "AutoCAD and SketchUp used to visualize scopes before permits are pulled — fewer surprises during construction." },
            ].map((c) => (
              <div className="svc" key={c.idx}>
                <div className="svc__idx">{c.idx}</div>
                <h3 className="svc__title">{c.t}</h3>
                <p className="svc__desc">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip
        title={<>Want to <span className="it">talk</span> to a past client?</>}
        lead="On request, we'll connect you directly with a past client in your project category. No script, no curation — just a phone number and an introduction."
      />
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TestimonialsApp />);
