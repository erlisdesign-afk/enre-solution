/* About page — Meet the Principal */

function AboutApp() {
  return (
    <Page current="about.html">
      <PageHero
        breadcrumb={[{ label: "Erne", href: "index.html" }, { label: "About" }]}
        eyebrow="MEET THE PRINCIPAL"
        title={<>Ernesto <span className="it">Carbonell</span>.</>}
        lead="Certified General Contractor and Certified Roofing Contractor in Florida. Civil engineer by training, principal by responsibility — every project runs through one accountable system."
        meta={[
          ["License (GC)", "CGC1536878"],
          ["License (Roofing)", "CCC1337466"],
          ["Education", "B.Sc. Civil Engineering"],
          ["Languages", "English · Spanish"],
        ]}
      />

      <section className="section">
        <div className="wrap">
          <div className="section__head" style={{ gridTemplateColumns: "1fr 1.2fr", alignItems: "start", marginBottom: 56 }}>
            <div>
              <span className="eyebrow">BIOGRAPHY</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>
                A civil engineer who runs every project personally.
              </h2>
            </div>
            <div style={{ fontSize: 17, color: "var(--gray-700)", lineHeight: 1.65, display: "grid", gap: 18, maxWidth: "60ch" }}>
              <p>Born in Cuba, Ernesto Carbonell earned a Bachelor of Science in Civil Engineering and brings over 10 years of combined experience in construction management and project execution across residential and commercial sectors.</p>
              <p>Ernesto holds active Florida licenses as a Certified General Contractor (<strong>CGC1536878</strong>) and Certified Roofing Contractor (<strong>CCC1337466</strong>), ensuring all projects are delivered in full compliance with state regulations and industry standards. Throughout his career, he has managed all phases of construction with a strong focus on budget control, quality assurance, and contract management.</p>
              <p>Utilizing industry-standard software such as <strong>AutoCAD</strong> and <strong>SketchUp</strong> as support tools, Ernesto enhances coordination, visualization, and overall project efficiency throughout all phases of construction.</p>
              <p>Fluent in <strong>English and Spanish</strong>, he serves a diverse client base across Florida with clear communication and a results-driven approach.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Model */}
      <section className="section section--bg">
        <div className="wrap">
          <div className="section__head">
            <div>
              <span className="eyebrow">THE MODEL</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>
                One company. One point of contact. Total accountability.
              </h2>
            </div>
            <p className="h-lead">
              Every project is managed under a single, streamlined system led by Erne Solution. From permitting and scheduling to procurement and quality control, every phase is tightly coordinated while licensed trade partners execute the work under direct oversight.
            </p>
          </div>

          <div className="services__grid">
            {[
              { idx: "M / 01", t: "Single coordinated system", d: "Permitting, scheduling, procurement and QC all run through one system led by the principal — not subcontracted out to whichever crew bid lowest that week." },
              { idx: "M / 02", t: "Vetted trade partners", d: "Licensed trade partners execute the work under direct oversight. Same trusted network — long-term relationships, not one-off bids." },
              { idx: "M / 03", t: "Clear communication path", d: "One number, one PM, one email thread. Faster decision-making, consistent execution from start to finish — regardless of project size." },
              { idx: "M / 04", t: "Statewide control", d: "Serving projects across Florida with the same level of control, precision, and professional management on every job.", feature: true },
            ].map((v) => (
              <div className={"svc" + (v.feature ? " svc--feature" : "")} key={v.idx}>
                <div className="svc__idx">{v.idx}</div>
                <h3 className="svc__title">{v.t}</h3>
                <p className="svc__desc">{v.d}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48, padding: "32px", background: "var(--paper)", border: "1px solid var(--hairline)", fontSize: 18, color: "var(--ink)", lineHeight: 1.55, textAlign: "center", textWrap: "balance" }}>
            <strong>No confusion. No finger-pointing. No chasing multiple contractors.</strong><br />
            <span style={{ color: "var(--gray-700)" }}>Just one team fully responsible for delivering results.</span>
          </div>
        </div>
      </section>

      {/* Credentials block */}
      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div>
              <span className="eyebrow">CREDENTIALS</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>Active, current, verifiable.</h2>
            </div>
            <p className="h-lead">
              Both licenses are current and verifiable directly through the Florida Department of Business and Professional Regulation. We carry comprehensive general liability and workers' compensation coverage.
            </p>
          </div>

          <div className="stats__grid" style={{ borderTop: "1px solid var(--hairline)", borderBottom: "1px solid var(--hairline)", padding: "48px 0" }}>
            <div className="stats__item">
              <div className="stats__num tab" style={{ fontSize: "clamp(36px, 4vw, 56px)" }}>CGC<span className="suffix">1536878</span></div>
              <div className="stats__label">Certified General Contractor</div>
              <div className="stats__sub">State of Florida · active</div>
            </div>
            <div className="stats__item">
              <div className="stats__num tab" style={{ fontSize: "clamp(36px, 4vw, 56px)" }}>CCC<span className="suffix">1337466</span></div>
              <div className="stats__label">Certified Roofing Contractor</div>
              <div className="stats__sub">State of Florida · active</div>
            </div>
            <div className="stats__item">
              <div className="stats__num tab">EN<span className="suffix">·ES</span></div>
              <div className="stats__label">Bilingual service</div>
              <div className="stats__sub">English and Spanish, fluent</div>
            </div>
            <div className="stats__item">
              <div className="stats__num tab">B.Sc<span className="suffix">CE</span></div>
              <div className="stats__label">Civil Engineering</div>
              <div className="stats__sub">Bachelor of Science</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bg">
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <span className="eyebrow">WORK WITH US</span>
            <h2 className="section__title" style={{ marginTop: 16 }}>Speak directly with the principal.</h2>
            <p style={{ fontSize: 17, color: "var(--gray-700)", lineHeight: 1.6, maxWidth: "50ch", marginTop: 24 }}>
              No call center, no routing tree, no junior assistant. When you call Erne Solution, you reach Ernesto — or get a callback the same business day.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href="contact.html">Start a conversation <Arrow /></a>
              <a className="btn btn-secondary" href="portfolio.html">See selected projects</a>
            </div>
          </div>
          <div style={{ aspectRatio: "4/5", overflow: "hidden", background: "var(--bg)" }}>
            <img src="images/projects/addition-4.jpg" alt="Site at golden hour" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </section>

      <CTAStrip />
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<AboutApp />);
