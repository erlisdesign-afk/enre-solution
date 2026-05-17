/* Team / Principal page — single principal model */

function TeamApp() {
  return (
    <Page current="about.html">
      <PageHero
        breadcrumb={[{ label: "Erne", href: "index.html" }, { label: "The Principal" }]}
        eyebrow="ONE PRINCIPAL · VETTED TRADE PARTNERS"
        title={<>Built around <span className="it">one</span> accountable principal.</>}
        lead="Erne Solution doesn't operate as a network of project managers — every job is led directly by the principal. Licensed trade partners execute under his direct oversight."
        meta={[
          ["Principal", "Ernesto Carbonell"],
          ["Licenses", "CGC1536878 · CCC1337466"],
          ["Education", "B.Sc. Civil Engineering"],
          ["Languages", "English · Spanish"],
        ]}
      />

      <section className="section">
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 56, alignItems: "start" }}>
            <div>
              <div style={{ aspectRatio: "4/5", overflow: "hidden", background: "var(--bg)", position: "relative" }}>
                <img src="images/projects/addition-4.jpg" alt="Ernesto Carbonell on site" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.1)" }} />
                <div style={{ position: "absolute", bottom: 16, left: 16, background: "rgba(255,255,255,0.92)", padding: "8px 12px", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  Tampa, FL · 2025
                </div>
              </div>
            </div>
            <div>
              <span className="eyebrow">PRINCIPAL</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>Ernesto Carbonell</h2>
              <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--blue-700)", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 28 }}>
                Founder · Civil Engineer · CGC1536878 · CCC1337466
              </div>
              <div style={{ fontSize: 17, color: "var(--gray-700)", lineHeight: 1.65, display: "grid", gap: 18 }}>
                <p>Born in Cuba, Ernesto Carbonell earned a Bachelor of Science in Civil Engineering and brings over 10 years of combined experience in construction management and project execution across residential and commercial sectors.</p>
                <p>Active Florida licenses as a Certified General Contractor (CGC1536878) and Certified Roofing Contractor (CCC1337466) ensure all projects are delivered in full compliance with state regulations and industry standards.</p>
                <p>Throughout his career, he has managed all phases of construction with a strong focus on budget control, quality assurance, and contract management. Utilizing AutoCAD and SketchUp as support tools, he enhances coordination, visualization, and overall project efficiency throughout all phases of construction.</p>
                <p>Fluent in English and Spanish, he serves a diverse client base across Florida with clear communication and a results-driven approach.</p>
              </div>
              <div style={{ marginTop: 36, display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["Project management", "Structural eng.", "Budget control", "Contract management", "Quality assurance", "AutoCAD", "SketchUp", "Bilingual EN/ES"].map(s => (
                  <span key={s} className="member__skill">{s}</span>
                ))}
              </div>
              <div style={{ marginTop: 36, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a className="btn btn-primary" href="contact.html">Speak with Ernesto <Arrow /></a>
                <a className="btn btn-secondary" href="tel:8136015057">Call (813) 601-5057</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bg">
        <div className="wrap">
          <div className="section__head">
            <div>
              <span className="eyebrow">THE NETWORK</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>One principal. A vetted trade network.</h2>
            </div>
            <p className="h-lead">
              We don't keep a permanent crew on payroll — we work with the same licensed, vetted trade partners on every project. Long-term relationships, not one-off bids.
            </p>
          </div>

          <div className="services__grid">
            {[
              { idx: "T / 01", t: "Structural & framing", d: "Licensed framing crews experienced in second-story additions, code-compliant retrofits, and storm-rated assemblies." },
              { idx: "T / 02", t: "MEP trades", d: "Mechanical, electrical, plumbing — each under separate license, coordinated through one drawing set produced by the principal." },
              { idx: "T / 03", t: "Roofing crews", d: "Specialized roofing teams executing under CCC1337466 with manufacturer-warranted material systems." },
              { idx: "T / 04", t: "Finish trades", d: "Tile, flooring, cabinetry, paint and lighting — selected per scope, supervised directly through final punch list." },
            ].map((v) => (
              <div className="svc" key={v.idx}>
                <div className="svc__idx">{v.idx}</div>
                <h3 className="svc__title">{v.t}</h3>
                <p className="svc__desc">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip />
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TeamApp />);
