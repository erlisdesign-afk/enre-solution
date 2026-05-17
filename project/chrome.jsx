/* Erne — shared chrome: UtilBar, Nav, Footer, PageHero, helpers.
   Exported to window so per-page scripts can use them. */

const Arrow = ({ size = 14 }) => (
  <svg className="arrow" width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
  </svg>
);

const ArrowUp = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="M4 12L12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
  </svg>
);

const Brand = ({ light }) => (
  <a href="index.html" className="brand" aria-label="Erne Solution — General Contractor" style={light ? { color: "white" } : null}>
    <img
      src="images/erne-brand.png"
      alt="Erne Solution General Contractor"
      className={"brand-logo" + (light ? " brand-logo--dark" : "")}
    />
  </a>
);

const NAV_LINKS = [
  { label: "Work",         href: "portfolio.html"    },
  { label: "Services",     href: "services.html"     },
  { label: "About",        href: "about.html"        },
  { label: "Testimonials", href: "testimonials.html" },
  { label: "Journal",      href: "blog.html"         },
  { label: "Contact",      href: "contact.html"      },
];

function UtilBar() {
  return (
    <div className="util">
      <div className="wrap util__row">
        <div className="util__left">
          <span><span className="dot" />Licensed in Florida</span>
          <span>CGC1536878 · CCC1337466</span>
          <span>Bonded &amp; insured</span>
        </div>
        <div className="util__right">
          <a href="tel:8136015057">+1 (813) 601&#8209;5057</a>
          <a href="mailto:hello@ernesolutions.com">hello@ernesolutions.com</a>
          <a href="profile.html">Client portal ↗</a>
        </div>
      </div>
    </div>
  );
}

function Nav({ current }) {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [open]);
  return (
    <header className="nav">
      <div className="wrap nav__row">
        <Brand />
        <nav className="nav__links">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}
               className={"nav__link" + (current === l.href ? " active" : "")}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__cta">
          <a className="btn btn-ghost" href="portfolio.html">View portfolio</a>
          <a className="btn btn-primary" href="contact.html">Request estimate <Arrow /></a>
          <button className="nav__burger" aria-label="Open menu" onClick={() => setOpen(!open)}>
            <span />
          </button>
        </div>
      </div>
      <div className={"nav__mobile" + (open ? " open" : "")}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href}
             className={current === l.href ? "active" : ""}>
            {l.label}
          </a>
        ))}
        <div className="cta-row">
          <a className="btn btn-primary" href="contact.html">Request estimate <Arrow /></a>
          <a className="btn btn-secondary" href="tel:8136015057">Call (813) 601-5057</a>
        </div>
      </div>
    </header>
  );
}

/* ---------- Inner page hero: breadcrumb + title + lead ---------- */
function PageHero({ eyebrow, title, lead, breadcrumb, meta, light }) {
  return (
    <section className={"page-hero" + (light ? " page-hero--light" : "")}>
      <div className="wrap">
        {breadcrumb && (
          <div className="breadcrumb">
            {breadcrumb.map((b, i) => (
              <React.Fragment key={i}>
                {b.href ? <a href={b.href}>{b.label}</a> : <span>{b.label}</span>}
                {i < breadcrumb.length - 1 && <span className="sep">/</span>}
              </React.Fragment>
            ))}
          </div>
        )}
        <div className="page-hero__grid">
          <div>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1 className="page-hero__title">{title}</h1>
          </div>
          <div className="page-hero__lead">
            {lead && <p>{lead}</p>}
            {meta && (
              <div className="page-hero__meta">
                {meta.map(([k, v], i) => (
                  <div key={i}><div className="k">{k}</div><div className="v">{v}</div></div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Marquee ---------- */
function Marquee({ items }) {
  const row = items.map((t, i) => (
    <React.Fragment key={i}>{t}<i>—</i></React.Fragment>
  ));
  return (
    <div className="marquee">
      <div className="marquee__track">
        <span>{row}{row}</span>
      </div>
    </div>
  );
}

/* ---------- Final CTA strip used on most pages ---------- */
function CTAStrip({ title, lead }) {
  return (
    <section className="cta">
      <div className="wrap cta__inner">
        <div>
          <span className="eyebrow dark plain" style={{ color: "#7A9BF0" }}>START / 01</span>
          <h2 style={{ marginTop: 16 }}>{title || <>Let's build <span className="it">something</span> that lasts.</>}</h2>
          <p className="cta__sub">{lead || "Free site visit, written ballpark in 72 hours, no obligation. Tell us what you're planning — we'll tell you exactly what it takes."}</p>
          <div className="cta__buttons">
            <a className="btn btn-primary on-dark" href="contact.html">Request free estimate <Arrow /></a>
            <a className="btn btn-secondary on-dark" href="tel:8136015057">Call (813) 601-5057</a>
          </div>
        </div>
        <aside className="cta__card">
          <div className="heading">What you get on call #1</div>
          <div className="row"><span className="k">Initial site walk</span><span className="v">Within 5 business days</span></div>
          <div className="row"><span className="k">Written ballpark</span><span className="v">72 hours</span></div>
          <div className="row"><span className="k">Detailed proposal</span><span className="v">2 weeks</span></div>
          <div className="row"><span className="k">Direct line to principal</span><span className="v">Day one</span></div>
          <div className="row"><span className="k">Cost</span><span className="v">$0 — no obligation</span></div>
        </aside>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Brand light />
            <p>Licensed general contractor and roofing specialist. Florida-built for ten years and counting. CGC1536878 · CCC1337466.</p>
          </div>
          <div className="footer__col">
            <h4>Services</h4>
            <ul>
              <li><a href="services.html">New construction</a></li>
              <li><a href="services.html">Additions</a></li>
              <li><a href="services.html">Remodeling</a></li>
              <li><a href="services.html">Roofing</a></li>
              <li><a href="services.html">Commercial</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Studio</h4>
            <ul>
              <li><a href="portfolio.html">Work</a></li>
              <li><a href="about.html">About Ernesto</a></li>
              <li><a href="testimonials.html">Testimonials</a></li>
              <li><a href="blog.html">Journal</a></li>
            </ul>
          </div>
          <div className="footer__col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:8136015057">+1 (813) 601-5057</a></li>
              <li><a href="mailto:hello@ernesolutions.com">hello@ernesolutions.com</a></li>
              <li><a href="#">2410 N Florida Ave<br/>Tampa, FL 33602</a></li>
              <li><a href="profile.html">Client portal ↗</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <div>© 2026 Erne Solutions, LLC · CGC1536878 · CCC1337466</div>
          <div style={{ display: "flex", gap: 28 }}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Page shell ---------- */
function Page({ current, children }) {
  return (
    <div className="page">
      <UtilBar />
      <Nav current={current} />
      {children}
      <Footer />
    </div>
  );
}

Object.assign(window, {
  Arrow, ArrowUp, Brand, UtilBar, Nav, PageHero, Marquee, CTAStrip, Footer, Page, NAV_LINKS
});
