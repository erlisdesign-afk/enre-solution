/* Blog (list) page */

const POSTS = [
  {
    slug: "5-essential-roofing-maintenance-tips",
    title: "5 essential roofing maintenance tips to extend roof lifespan",
    excerpt: "The five things every Florida homeowner should be doing twice a year — and the two things you should never let a roofer skip.",
    category: "Roofing", date: "Jan 15, 2024", read: 5,
    author: "Ernesto Carbonell",
    img: "images/projects/remodel-5.jpg",
    feature: true,
  },
  {
    slug: "kitchen-renovation-trends-2024",
    title: "Kitchen renovation trends for 2024",
    excerpt: "Why open-concept is finally cooling off, and the four hardware details that separate a $40k kitchen from a $90k one.",
    category: "Residential", date: "Jan 10, 2024", read: 7,
    author: "Ernesto Carbonell",
    img: "images/projects/remodel-1.jpg",
  },
  {
    slug: "commercial-construction-timeline",
    title: "Understanding commercial construction timelines",
    excerpt: "A phase-by-phase breakdown of where commercial projects actually take time — and the three places to invest in compression.",
    category: "Commercial", date: "Jan 5, 2024", read: 8,
    author: "Ernesto Carbonell",
    img: "images/projects/remodel-3.jpg",
  },
  {
    slug: "second-story-addition-benefits",
    title: "Benefits of adding a second story to your home",
    excerpt: "How vertical expansion compares to footprint additions in cost, permit complexity and appraisal lift.",
    category: "Residential", date: "Dec 28, 2023", read: 6,
    author: "Ernesto Carbonell",
    img: "images/projects/addition-1.jpg",
  },
  {
    slug: "choosing-right-roofing-materials",
    title: "Choosing the right roofing materials for your climate",
    excerpt: "Asphalt, metal, tile, TPO. A direct comparison of cost, lifespan and hurricane performance for Florida roofs.",
    category: "Roofing", date: "Dec 20, 2023", read: 8,
    author: "Ernesto Carbonell",
    img: "images/projects/remodel-2.jpg",
  },
  {
    slug: "bathroom-remodel-checklist",
    title: "Complete bathroom remodel checklist",
    excerpt: "A planning checklist we share with every bathroom-remodel client on day one. Twelve items, no fluff.",
    category: "Residential", date: "Dec 15, 2023", read: 7,
    author: "Ernesto Carbonell",
    img: "images/projects/remodel-4.jpg",
  },
  {
    slug: "permits-florida-construction",
    title: "Why pulling permits matters (and what it actually costs)",
    excerpt: "The hidden insurance and resale consequences of un-permitted work — and why we'll lose a job over it.",
    category: "Process", date: "Dec 8, 2023", read: 5,
    author: "Ernesto Carbonell",
    img: "images/projects/addition-3.jpg",
  },
];

function BlogApp() {
  const feature = POSTS.find(p => p.feature);
  const rest = POSTS.filter(p => !p.feature);
  return (
    <Page current="blog.html">
      <PageHero
        breadcrumb={[{ label: "Erne", href: "index.html" }, { label: "Journal" }]}
        eyebrow="JOURNAL / WRITING FROM THE FIELD"
        title={<>Notes from the <span className="it">site.</span></>}
        lead="Construction is misunderstood mostly because no one explains it well. We try to fix that here — short, specific writing from our PMs and tradespeople, not a marketing department."
        meta={[
          ["Updated", "Monthly"],
          ["Written by", "Our PMs and trades"],
          ["No SEO mush", "Promise"],
          ["Subscribe", "Once a month, no spam"],
        ]}
      />

      <section className="section" style={{ paddingTop: "clamp(48px, 5vw, 80px)" }}>
        <div className="wrap">
          {/* Featured post */}
          <a className="blog-feature" href={"blog-" + feature.slug + ".html"}>
            <div className="blog-feature__media"><img src={feature.img} alt={feature.title} /></div>
            <div className="blog-feature__body">
              <div className="blog-feature__cat">FEATURED · {feature.category}</div>
              <h2 className="blog-feature__title">{feature.title}</h2>
              <p className="blog-feature__excerpt">{feature.excerpt}</p>
              <div className="blog-feature__meta">
                <span>{feature.author}</span>
                <span>{feature.date}</span>
                <span>{feature.read} min read</span>
              </div>
            </div>
          </a>

          {/* Category filter */}
          <div className="chips">
            <span className="chips__label">CATEGORY</span>
            {["All", "Residential", "Commercial", "Roofing", "Process"].map((c, i) => (
              <button key={c} className={"chip" + (i === 0 ? " active" : "")}>{c}</button>
            ))}
          </div>

          {/* Grid */}
          <div className="blog-grid">
            {rest.map(p => (
              <a key={p.slug} className="post" href={"blog-" + p.slug + ".html"}>
                <div className="post__media">
                  <span className="post__cat">{p.category}</span>
                  <img src={p.img} alt={p.title} />
                </div>
                <div className="post__date">{p.date} · {p.read} min read</div>
                <h3 className="post__title">{p.title}</h3>
                <p className="post__excerpt">{p.excerpt}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section section--bg" style={{ paddingTop: "clamp(48px, 5vw, 80px)" }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <span className="eyebrow">SUBSCRIBE / ONCE A MONTH</span>
            <h2 className="section__title" style={{ marginTop: 16 }}>One email per month. Mostly construction writing. Occasionally a project we're proud of.</h2>
          </div>
          <form className="form" onSubmit={(e) => e.preventDefault()}>
            <div className="field">
              <label>Email address</label>
              <input type="email" placeholder="you@example.com" />
            </div>
            <button className="btn btn-primary" type="submit" style={{ justifySelf: "start" }}>
              Subscribe <Arrow />
            </button>
            <p className="hint" style={{ fontSize: 12, color: "var(--gray-500)" }}>
              We never sell your address. Unsubscribe in one click, anytime.
            </p>
          </form>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<BlogApp />);
