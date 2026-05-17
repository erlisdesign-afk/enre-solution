/* Portfolio detail — Palmetto Second-Story (real project from brief) */

function PortfolioDetailApp() {
  return (
    <Page current="portfolio.html">
      <PageHero
        breadcrumb={[
          { label: "Erne", href: "index.html" },
          { label: "Work", href: "portfolio.html" },
          { label: "Palmetto second-story" },
        ]}
        eyebrow="CASE STUDY / 01"
        title={<>Palmetto <span className="it">second-story</span> addition.</>}
        lead="A hurricane-impacted home in a flood zone, elevated with a new second floor for all primary living areas. The first level was converted to non-habitable flood-compliant space; we delivered ~2,667 SF of new conditioned area, all under current wind and flood code."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="pd-hero__cover">
            <img src="images/projects/addition-1.jpg" alt="Palmetto second story addition exterior" />
          </div>

          <div className="pd-meta">
            <div><div className="k">Location</div><div className="v">Palmetto, FL</div></div>
            <div><div className="k">Type</div><div className="v">Residential</div></div>
            <div><div className="k">Duration</div><div className="v">5 months</div></div>
            <div><div className="k">New area</div><div className="v">~2,667 SF conditioned</div></div>
            <div><div className="k">Zone</div><div className="v">Flood zone</div></div>
            <div><div className="k">Conditions</div><div className="v">Hurricane-impacted home</div></div>
            <div><div className="k">License</div><div className="v">CGC1536878</div></div>
            <div><div className="k">Status</div><div className="v">Delivered · code-compliant</div></div>
          </div>

          <div className="pd-body">
            <div className="pd-section">
              <h3>The challenge</h3>
              <p>
                The homeowner needed to elevate an existing hurricane-impacted home in a flood zone by adding a new second floor for all primary living areas.
              </p>
              <p>
                The project required converting the first level to non-habitable flood-compliant space and delivering approximately <strong>2,667 SF of new conditioned area</strong>, all within current wind and flood code requirements.
              </p>
              <p>
                <strong>The biggest concern:</strong> safely adding a full second story to an existing structure in a high-risk flood zone while ensuring full structural compliance.
              </p>
            </div>
            <div className="pd-section">
              <h3>Our approach</h3>
              <p>
                Working under CGC1536878, we ran the project through one coordinated system — permitting, scheduling, structural engineering, and trade coordination led directly by the principal. Licensed trade partners executed under direct oversight.
              </p>
              <p>
                AutoCAD and SketchUp were used to coordinate the existing-structure reinforcement, new truss system, and MEP layouts before a single permit was pulled — ensuring every trade had a coordinated, conflict-free set of drawings on day one.
              </p>
            </div>
          </div>

          {/* Project scope */}
          <div className="section__head" style={{ marginBottom: 32 }}>
            <div>
              <span className="eyebrow">PROJECT SCOPE / 10 ITEMS</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>What was delivered.</h2>
            </div>
            <p className="h-lead">
              The complete scope executed under one accountable team — from structural engineering through final inspections and closeout documentation.
            </p>
          </div>

          <ul className="scope" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px", listStyle: "none", padding: 0, marginBottom: 80 }}>
            {[
              "Structural engineering for the new second-story addition, including full reinforcement of the existing structure",
              "Demolition of existing roof to allow vertical expansion",
              "Installation of new floor and roof truss system",
              "Installation of new shingle roof system",
              "Full MEP rough-in (mechanical, electrical, plumbing) for the new layout",
              "New gas system installation and integration",
              "Creation of new interior framing based on redesigned floor plan",
              "Coordination of all trades for second-floor construction and system integration",
              "Installation of impact windows",
              "Final inspections, punch list completion, and project closeout documentation",
            ].map((x, i) => (
              <li key={i} style={{
                padding: "16px 0",
                borderBottom: "1px dashed var(--hairline)",
                display: "flex", alignItems: "flex-start", gap: 14,
                fontSize: 15, lineHeight: 1.55,
              }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--blue-500)", flexShrink: 0, paddingTop: 2 }}>/ {String(i + 1).padStart(2, '0')}</span>
                {x}
              </li>
            ))}
          </ul>

          {/* Gallery */}
          <div className="section__head" style={{ marginBottom: 32 }}>
            <div>
              <span className="eyebrow">JOB SITE / GALLERY</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>From framing through finish.</h2>
            </div>
            <p className="h-lead">
              Imagery from the Palmetto job site documenting the addition through key construction phases.
            </p>
          </div>

          <div className="pd-gallery">
            <div className="pd-gallery__item wide"><img src="images/projects/addition-2.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/addition-3.jpg" alt="" /></div>
            <div className="pd-gallery__item tall"><img src="images/projects/remodel-1.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/addition-4.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/remodel-3.jpg" alt="" /></div>
            <div className="pd-gallery__item wide"><img src="images/projects/remodel-5.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/remodel-6.jpg" alt="" /></div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="section section--bg">
        <div className="wrap">
          <div className="section__head" style={{ marginBottom: 32 }}>
            <div>
              <span className="eyebrow">OUTCOMES</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>~2,667 SF of new living area. Fully code-compliant.</h2>
            </div>
            <p className="h-lead">
              The home was elevated above the flood plain, gained a full second floor of primary living area, and was delivered under current wind and flood code with full closeout documentation.
            </p>
          </div>

          <div className="stats__grid" style={{ borderTop: "1px solid var(--hairline)", paddingTop: 48 }}>
            <div className="stats__item">
              <div className="stats__num tab">2,667<span className="suffix">sf</span></div>
              <div className="stats__label">New conditioned area</div>
              <div className="stats__sub">Primary living, second floor</div>
            </div>
            <div className="stats__item">
              <div className="stats__num tab">5<span className="suffix">mo</span></div>
              <div className="stats__label">Project duration</div>
              <div className="stats__sub">Permit through closeout</div>
            </div>
            <div className="stats__item">
              <div className="stats__num tab">100<span className="suffix">%</span></div>
              <div className="stats__label">Code compliance</div>
              <div className="stats__sub">Wind &amp; flood requirements</div>
            </div>
            <div className="stats__item">
              <div className="stats__num tab">1<span className="suffix">PM</span></div>
              <div className="stats__label">Single point of contact</div>
              <div className="stats__sub">Principal-led throughout</div>
            </div>
          </div>
        </div>
      </section>

      <CTAStrip />
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<PortfolioDetailApp />);
