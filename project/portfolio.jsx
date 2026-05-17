/* Portfolio (list) — Selected projects, principal-led */

function PortfolioApp() {
  return (
    <Page current="portfolio.html">
      <PageHero
        breadcrumb={[{ label: "Erne", href: "index.html" }, { label: "Work" }]}
        eyebrow="SELECTED PROJECTS"
        title={<>A closer look at how we <span className="it">execute.</span></>}
        lead="Each project reflects disciplined coordination, precise execution, and full accountability from concept through completion — delivering results that meet both structural and financial expectations."
        meta={[
          ["Showcase", "Selected case studies"],
          ["Coverage", "Florida statewide"],
          ["Licenses", "CGC1536878 · CCC1337466"],
          ["Project archive", "Available on request"],
        ]}
      />

      <section className="section" style={{ paddingTop: "clamp(48px, 5vw, 80px)" }}>
        <div className="wrap">
          {/* Featured detailed project — Palmetto */}
          <article className="proj" style={{ borderTop: 0, paddingTop: 0 }}>
            <div className="proj__media">
              <span className="proj__media-tag">Residential · Addition</span>
              <img src="images/projects/addition-1.jpg" alt="Palmetto second-story addition" />
            </div>
            <div className="proj__body">
              <div className="proj__idx">→ 01 / Featured case study</div>
              <h3 className="proj__title">Palmetto second-story addition</h3>
              <p className="proj__desc">
                Hurricane-impacted home in a flood zone, elevated with a new second floor for all primary living areas. First level converted to non-habitable flood-compliant space; ~2,667 SF of new conditioned area, all under current wind and flood code.
              </p>
              <div className="proj__facts">
                <div><div className="k">Location</div><div className="v">Palmetto, FL</div></div>
                <div><div className="k">Type</div><div className="v">Residential</div></div>
                <div><div className="k">Duration</div><div className="v">5 months</div></div>
              </div>
              <a className="proj__link" href="portfolio-palmetto-second-story.html">Read full case study <Arrow /></a>
            </div>
          </article>

          {/* Capability gallery — additional imagery from the studio */}
          <div className="section__head" style={{ marginTop: 96, marginBottom: 32 }}>
            <div>
              <span className="eyebrow">CAPABILITY GALLERY</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>From the studio's portfolio.</h2>
            </div>
            <p className="h-lead">
              Imagery from completed residential additions, remodels and roofing scopes. Full case studies are added as projects close out — contact us for archive access.
            </p>
          </div>

          <div className="pd-gallery" style={{ marginBottom: 64 }}>
            <div className="pd-gallery__item wide"><img src="images/projects/addition-2.jpg" alt="Addition exterior" /></div>
            <div className="pd-gallery__item"><img src="images/projects/addition-3.jpg" alt="" /></div>
            <div className="pd-gallery__item tall"><img src="images/projects/remodel-1.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/addition-4.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/remodel-3.jpg" alt="" /></div>
            <div className="pd-gallery__item wide"><img src="images/projects/remodel-5.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/remodel-6.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/remodel-2.jpg" alt="" /></div>
            <div className="pd-gallery__item"><img src="images/projects/remodel-4.jpg" alt="" /></div>
          </div>

          {/* Categories overview */}
          <div className="section__head" style={{ marginTop: 96, marginBottom: 32 }}>
            <div>
              <span className="eyebrow">CATEGORIES WE BUILD</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>What's in the portfolio.</h2>
            </div>
            <p className="h-lead">
              We work across three primary categories — full case studies are documented and available on request, with the Palmetto second-story serving as a representative example of how every project is executed.
            </p>
          </div>

          <div className="services__grid">
            {[
              { idx: "CAT / 01", t: "Residential", d: "New construction, additions, and remodeling. Including the featured Palmetto second-story — hurricane-impacted home elevation in a flood zone." },
              { idx: "CAT / 02", t: "Commercial", d: "Ground-up commercial construction and tenant improvements. Office, retail, and light-industrial scopes coordinated around active operations." },
              { idx: "CAT / 03", t: "Roofing", d: "Roof replacements, repairs, scheduled maintenance, and new-construction roofing under CCC1337466.", feature: true },
            ].map((c) => (
              <div className={"svc" + (c.feature ? " svc--feature" : "")} key={c.idx}>
                <div className="svc__idx">{c.idx}</div>
                <h3 className="svc__title">{c.t}</h3>
                <p className="svc__desc">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip
        title={<>See yours <span className="it">built</span> here next.</>}
        lead="Free site visit, written ballpark, no obligation. Tell us what you're planning — we'll tell you exactly what it takes."
      />
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<PortfolioApp />);
