/* Services page — General Contracting + Roofing Contracting */

const GC_SERVICES = [
  {
    idx: "GC / 01", name: "Residential new construction",
    lead: "We manage every phase of new home construction — from pre-construction planning and permitting to final delivery — ensuring quality, efficiency, and full code compliance.",
    meta: [["Permitting", "We handle all"], ["Code", "Florida 8th ed."], ["Oversight", "Principal-led"]],
    scope: ["Pre-construction planning", "Permitting & approvals", "Site & soil prep", "Foundation & structural", "Framing & envelope", "MEP rough-in", "Interior finishes", "Final delivery"],
  },
  {
    idx: "GC / 02", name: "Residential additions",
    lead: "We design and build seamless home additions that enhance space, functionality, and value while integrating perfectly with the existing structure.",
    meta: [["Includes", "Second-story / ADU"], ["Disruption", "Phased / minimal"], ["Code review", "In-house"]],
    scope: ["Structural assessment", "Engineering for new loads", "Exterior matching", "Roof tie-in", "MEP integration", "Stair / circulation", "Permit handling", "Final inspections"],
  },
  {
    idx: "GC / 03", name: "Residential remodeling",
    lead: "We transform existing homes through high-quality renovations — improving layout, finishes, and overall performance to meet modern living standards.",
    meta: [["Permits", "Always pulled"], ["Warranty", "Workmanship"], ["Scope", "Whole-home capable"]],
    scope: ["Interior & exterior painting", "Functional kitchen redesigns", "Bathroom renovations", "Flooring installation", "Lighting upgrades", "Permitted electrical / plumbing", "Layout reconfiguration", "Finish work"],
  },
  {
    idx: "GC / 04", name: "Commercial new construction",
    lead: "We deliver ground-up commercial projects with a focus on efficiency, coordination, and compliance — meeting timelines and business objectives.",
    meta: [["Permits", "Tracked daily"], ["ADA / Life safety", "In compliance"], ["Disruption", "After-hours capable"]],
    scope: ["Site & permitting", "MEP coordination", "ADA compliance", "Demising walls", "Storefront & signage", "Commercial finishes", "Life-safety systems", "Tenant turnover"],
  },
  {
    idx: "GC / 05", name: "Commercial remodeling",
    lead: "We upgrade and reconfigure commercial spaces to improve functionality, aesthetics, and operational performance — with minimal disruption to tenants.",
    meta: [["Phasing", "Around operations"], ["After-hours", "Available"], ["Permits", "Pulled before work"]],
    scope: ["Tenant improvement", "Interior reconfiguration", "MEP refresh", "Storefront updates", "ADA upgrades", "Lighting & ceiling", "Flooring & finish", "ADA / life safety"],
  },
];

const RF_SERVICES = [
  {
    idx: "RF / 01", name: "Roof replacements",
    lead: "Complete roof replacement services using high-quality materials to improve durability, performance, and protection against Florida's climate.",
    meta: [["License", "CCC1337466"], ["Warranty", "Manufacturer"], ["Systems", "Multi-system"]],
    scope: ["Roof inspection", "Tear-off & disposal", "Decking assessment", "Underlayment & flashing", "Shingle / metal / TPO", "Drainage & gutters", "Penetration sealing", "Final inspection"],
  },
  {
    idx: "RF / 02", name: "Roof repairs",
    lead: "Fast and reliable repairs to address leaks, storm damage, and general wear — extending the life of your roof and preventing escalating damage.",
    meta: [["Response", "Fast turnaround"], ["Storm damage", "Insurance help"], ["Diagnostic", "Full inspection"]],
    scope: ["Leak diagnosis", "Storm-damage assessment", "Flashing repair", "Shingle replacement", "Penetration resealing", "Decking spot repair", "Insurance claim help", "Photo documentation"],
  },
  {
    idx: "RF / 03", name: "Maintenance contracts",
    lead: "Scheduled inspections and preventive maintenance programs to keep your roof in optimal condition and avoid costly repairs down the line.",
    meta: [["Cadence", "Bi-annual + storm"], ["Reports", "Photo-documented"], ["Priority", "Same-day for clients"]],
    scope: ["Scheduled inspections", "Preventive cleaning", "Flashing checks", "Drainage clearing", "Penetration resealing", "Photo reports", "Issue forecasting", "Priority response"],
  },
  {
    idx: "RF / 04", name: "Roofing for new construction",
    lead: "Professional roofing installation for new builds, ensuring proper system design, code compliance, and long-term performance from day one.",
    meta: [["Coordination", "With GC scope"], ["Code", "Florida current ed."], ["Spec", "Owner-collab."]],
    scope: ["System design", "Material specification", "Underlayment system", "Flashing detailing", "Installation", "Penetration coordination", "Drainage planning", "Manufacturer warranty"],
  },
];

const FAQ = [
  { q: "What is the difference between your General Contracting and Roofing licenses?", a: "We hold two distinct Florida licenses: CGC1536878 (Certified General Contractor — covers residential and commercial construction) and CCC1337466 (Certified Roofing Contractor — covers all roofing-specific scopes). Most contractors hold only one. We hold both, which means we can handle the entire project under one accountable team." },
  { q: "Do you handle permitting?", a: "Yes — every permit on every project. We handle submittal, plan review responses, inspections and permit closeout directly. You never deal with the municipality yourself." },
  { q: "What areas of Florida do you serve?", a: "We serve projects across Florida. Every job is delivered with the same level of control, precision, and professional management — regardless of project size or location." },
  { q: "Do you speak Spanish?", a: "Yes. Ernesto is fluent in both English and Spanish, and serves a diverse client base across Florida with clear, direct communication in either language." },
  { q: "What software do you use to coordinate projects?", a: "We use AutoCAD and SketchUp as support tools to enhance coordination, visualization, and overall project efficiency throughout all phases of construction." },
  { q: "How do I get an estimate?", a: "Call (813) 601-5057 or submit the contact form. Initial conversations happen directly with the principal — not a junior assistant or call center." },
];

function FAQItem({ q, a, defaultOpen }) {
  const [open, setOpen] = React.useState(!!defaultOpen);
  return (
    <div className={"faq__item" + (open ? " open" : "")}>
      <button className="faq__q" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className="faq__sign">+</span>
      </button>
      <div className="faq__a"><div style={{ paddingRight: 80 }}>{a}</div></div>
    </div>
  );
}

function ServiceBlock({ title, eyebrow, services }) {
  return (
    <section style={{ background: "var(--bg)", paddingBottom: "clamp(48px, 5vw, 80px)" }}>
      <div className="wrap">
        <div className="section__head" style={{ marginBottom: 48, paddingTop: "var(--section-pad)" }}>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="section__title" style={{ marginTop: 16 }}>{title}</h2>
          </div>
        </div>
        {services.map((s) => (
          <div className="svc-row" key={s.idx}>
            <div>
              <div className="idx">{s.idx}</div>
              <div className="name">{s.name}</div>
            </div>
            <div className="body">
              <p className="lead">{s.lead}</p>
              <div className="meta-grid">
                {s.meta.map(([k, v]) => (
                  <div key={k}>
                    <div className="k">{k}</div>
                    <div className="v">{v}</div>
                  </div>
                ))}
              </div>
              <ul className="scope">
                {s.scope.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesApp() {
  return (
    <Page current="services.html">
      <PageHero
        breadcrumb={[{ label: "Erne", href: "index.html" }, { label: "Services" }]}
        eyebrow="GENERAL CONTRACTING · ROOFING"
        title={<>Two licenses. <span className="it">Every</span> scope.</>}
        lead="We hold both Florida licenses — Certified General Contractor (CGC1536878) and Certified Roofing Contractor (CCC1337466). Residential, commercial, and roofing all run through the same accountable team."
        meta={[
          ["General contracting", "CGC1536878"],
          ["Roofing contracting", "CCC1337466"],
          ["Coverage", "Florida statewide"],
          ["Languages", "English · Spanish"],
        ]}
      />

      <Marquee items={[
        "Single point of contact", "CGC1536878", "CCC1337466",
        "Florida statewide", "Bilingual EN · ES",
        "AutoCAD · SketchUp", "10+ years experience",
      ]} />

      <ServiceBlock
        eyebrow="GENERAL CONTRACTING / 05"
        title="Residential and commercial — under one license."
        services={GC_SERVICES}
      />

      <ServiceBlock
        eyebrow="ROOFING CONTRACTING / 04"
        title="Replacement, repair, maintenance, new construction."
        services={RF_SERVICES}
      />

      <section className="section process">
        <div className="wrap">
          <div className="section__head">
            <div>
              <span className="eyebrow dark">THE MODEL</span>
              <h2 className="section__title" style={{ marginTop: 16, color: "var(--paper)" }}>One company. One point of contact.</h2>
            </div>
            <p className="h-lead">
              Every project — residential remodel, commercial buildout or roof replacement — runs through the same coordinated system. Permitting, scheduling, procurement and quality control led by the principal directly.
            </p>
          </div>
          <div className="process__list">
            {[
              { num: "M / 01", t: "Single system", c: "All phases tightly coordinated under one accountable team." },
              { num: "M / 02", t: "Direct oversight", c: "Licensed trade partners execute under principal-level oversight." },
              { num: "M / 03", t: "Clear communication", c: "Faster decisions, no finger-pointing between trades." },
              { num: "M / 04", t: "Statewide", c: "Same standard of control and precision across all of Florida." },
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

      <section className="section">
        <div className="wrap">
          <div className="section__head">
            <div>
              <span className="eyebrow">FREQUENTLY ASKED</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>Six questions every client asks first.</h2>
            </div>
            <p className="h-lead">
              If yours isn't here, call (813) 601-5057 or send a brief — we'll answer it directly.
            </p>
          </div>
          <div className="faq">
            {FAQ.map((f, i) => <FAQItem key={i} {...f} defaultOpen={i === 0} />)}
          </div>
        </div>
      </section>

      <CTAStrip />
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ServicesApp />);
