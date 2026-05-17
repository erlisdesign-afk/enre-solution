/* Blog post detail */

function BlogDetailApp() {
  return (
    <Page current="blog.html">
      <PageHero
        breadcrumb={[
          { label: "Erne", href: "index.html" },
          { label: "Journal", href: "blog.html" },
          { label: "Roofing maintenance" },
        ]}
        eyebrow="ROOFING · 5 MIN READ"
        title={<>5 essential roofing <span className="it">maintenance</span> tips to extend roof lifespan.</>}
        lead="The five things every Florida homeowner should be doing twice a year — and the two things you should never let a roofer skip on an inspection."
        meta={[
          ["Author", "Ernesto Carbonell, Principal"],
          ["Published", "January 15, 2024"],
          ["Reading time", "5 minutes"],
          ["Category", "Roofing"],
        ]}
      />

      <section style={{ background: "var(--paper)" }}>
        <div className="wrap">
          <div style={{ aspectRatio: "21/9", overflow: "hidden", background: "var(--bg)", marginTop: "-1px" }}>
            <img src="images/projects/remodel-5.jpg" alt="Roof inspection at golden hour" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>

          <div className="article">
            <aside className="article__side">
              <div className="k">Written by</div>
              <div className="v">Ernesto Carbonell</div>
              <div className="k">Role</div>
              <div className="v">Principal · CCC1337466</div>
              <div className="k">Published</div>
              <div className="v">Jan 15, 2024</div>
              <div className="k">Reading time</div>
              <div className="v">5 minutes</div>
              <div className="k">Tags</div>
              <div className="v" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                <span className="svc__tag">Maintenance</span>
                <span className="svc__tag">Roofing</span>
                <span className="svc__tag">Tips</span>
              </div>
            </aside>

            <div className="article__body">
              <p className="lead">
                Your roof is one of your home's most important assets — and the one most homeowners never look at until something starts leaking. A small amount of seasonal maintenance can extend a roof's lifespan by a decade and prevent five-figure repair bills.
              </p>

              <p>I've inspected Florida roofs across more than a decade in construction. The pattern is consistent: roofs fail not because the material was wrong, but because no one maintained them. Below are the five things every homeowner should be doing — and the two things to never let a roofer skip.</p>

              <h2>1. Inspect regularly — twice a year minimum</h2>
              <p>Schedule professional inspections at least twice a year, and always after severe weather. We look for damaged shingles, lifted edges, missing tiles, soft decking and signs of water ingress around penetrations (vents, chimneys, skylights). A 30-minute inspection costs nothing and can catch issues five years before they become emergencies.</p>

              <h2>2. Clean your gutters — actually clean them</h2>
              <p>Clogged gutters back water up under the drip edge, where it has a direct path into your soffit and fascia. Clean them at least twice a year — once in spring, once in late fall. If you have heavy tree cover, four times. This single chore prevents more roofing damage than any other.</p>

              <h2>3. Check your attic for leaks</h2>
              <p>Most roof leaks announce themselves in the attic long before they reach a ceiling. Walk your attic twice a year with a flashlight. Look for water staining on the underside of decking, daylight through joints, and any sign of mildew. Early detection can save you five figures in drywall and insulation replacement.</p>

              <blockquote>
                The single best predictor of a roof's lifespan isn't the material — it's whether anyone looked at it after install.
              </blockquote>

              <h2>4. Trim overhanging branches</h2>
              <p>Branches over your roof are abrasion damage waiting to happen. Even small branches scrub the granule layer off shingles and accelerate aging. Trim anything within six feet of the roof line — and if you can't reach it yourself, hire someone who can.</p>

              <h2>5. Annual professional maintenance</h2>
              <p>Once a year, have a certified contractor walk your roof. Not just look at it from the ground — actually walk it. They'll check sealants around penetrations, replace any lifted shingles, clear drainage paths, and document the roof's condition with photos.</p>

              <h2>Two things to never let a roofer skip</h2>
              <ul>
                <li><strong>Flashing inspection.</strong> 90% of roof leaks start at the flashing — not the field. Any inspection that doesn't include lifting and checking flashing edges around vents, chimneys and skylights is incomplete.</li>
                <li><strong>Documentation.</strong> Photos of every inspection, time-stamped and filed. If you sell the home, this becomes a major asset. If you file an insurance claim, it becomes essential.</li>
              </ul>

              <p>Florida's hot, humid, hurricane-prone climate is harder on roofs than almost anywhere in the country. Treating maintenance as optional is the most expensive choice you can make. Doing it right takes a few hours a year and extends your roof's useful life by ten or more.</p>

              <p style={{ marginTop: 40, padding: "20px 24px", background: "var(--bg)", borderLeft: "2px solid var(--blue-500)", fontSize: 16 }}>
                <strong>Want us to inspect your roof?</strong> First inspection is free — same business day for current clients, within five business days for everyone else. <a href="contact.html" style={{ color: "var(--blue-700)", textDecoration: "underline" }}>Schedule an inspection →</a>
              </p>
            </div>

            <aside className="article__share">
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>Share</div>
              <a href="#">Twitter <Arrow /></a>
              <a href="#">LinkedIn <Arrow /></a>
              <a href="#">Email <Arrow /></a>
              <a href="#" style={{ marginTop: 24 }}>Copy link <Arrow /></a>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--bg">
        <div className="wrap">
          <div className="section__head" style={{ marginBottom: 48 }}>
            <div>
              <span className="eyebrow">CONTINUE READING</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>More from the journal</h2>
            </div>
            <p className="h-lead">Three more pieces from our PMs and trades — short, specific, no marketing fluff.</p>
          </div>
          <div className="blog-grid">
            {[
              { slug: "choosing-right-roofing-materials", title: "Choosing the right roofing materials for your climate", cat: "Roofing", img: "images/projects/remodel-2.jpg", date: "Dec 20, 2023", excerpt: "Direct comparison of asphalt, metal, tile, and TPO for Florida roofs." },
              { slug: "kitchen-renovation-trends-2024", title: "Kitchen renovation trends for 2024", cat: "Residential", img: "images/projects/remodel-1.jpg", date: "Jan 10, 2024", excerpt: "Why open-concept is cooling off, and four hardware details that matter." },
              { slug: "permits-florida-construction", title: "Why pulling permits matters (and what it actually costs)", cat: "Process", img: "images/projects/addition-3.jpg", date: "Dec 8, 2023", excerpt: "Hidden insurance and resale consequences of un-permitted work." },
            ].map(p => (
              <a key={p.slug} className="post" href={"blog-" + p.slug + ".html"}>
                <div className="post__media">
                  <span className="post__cat">{p.cat}</span>
                  <img src={p.img} alt={p.title} />
                </div>
                <div className="post__date">{p.date}</div>
                <h3 className="post__title">{p.title}</h3>
                <p className="post__excerpt">{p.excerpt}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip />
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<BlogDetailApp />);
