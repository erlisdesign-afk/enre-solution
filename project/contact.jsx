/* Contact page — fully interactive form */

const SERVICES_OPTIONS = [
  { v: "residential",  t: "Residential",  s: "Builds, additions, remodels" },
  { v: "commercial",   t: "Commercial",   s: "TIs, buildouts, ground-up" },
  { v: "roofing",      t: "Roofing",      s: "Replacement, repair, storm" },
  { v: "remodel",      t: "Remodeling",   s: "Kitchen, bath, whole-home" },
  { v: "addition",     t: "Addition",     s: "2nd story, ADU, expansion" },
  { v: "other",        t: "Other / unsure", s: "Tell us in the brief" },
];

function ContactApp() {
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", service: "", brief: "", budget: "" });
  const [errors, setErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);

  function update(k, v) { setForm({ ...form, [k]: v }); }

  function submit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.email.trim()) errs.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email";
    if (!form.phone.trim()) errs.phone = "Required";
    if (!form.service) errs.service = "Pick one";
    if (!form.brief.trim()) errs.brief = "Tell us a bit";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    setTimeout(() => { setSent(true); setSending(false); }, 900);
  }

  return (
    <Page current="contact.html">
      <PageHero
        breadcrumb={[{ label: "Erne", href: "index.html" }, { label: "Contact" }]}
        eyebrow="START / 01"
        title={<>Tell us what you're <span className="it">planning.</span></>}
        lead="Free site visit, written ballpark, no obligation. We typically respond the same business day during Florida working hours."
        meta={[
          ["Phone", "(813) 601-5057"],
          ["Email", "hello@ernesolutions.com"],
          ["Hours", "Mon–Fri · 7am–6pm ET"],
          ["Response time", "Same business day"],
        ]}
      />

      <section className="section" style={{ paddingTop: "clamp(48px, 5vw, 80px)" }}>
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 64 }}>

            {/* Left: contact info */}
            <aside style={{ display: "grid", gap: 32, alignContent: "start" }}>
              <div className="surface" style={{ padding: 28 }}>
                <div className="surface__num">CONTACT / 01</div>
                <div className="surface__title">Speak with a person</div>
                <p className="surface__copy">Our PM line is answered live during business hours — not a call center, not a routing tree.</p>
                <div style={{ marginTop: 24, display: "grid", gap: 12 }}>
                  <a href="tel:8136015057" style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>(813) 601-5057</a>
                  <a href="mailto:hello@ernesolutions.com" style={{ fontSize: 15, color: "var(--gray-700)" }}>hello@ernesolutions.com</a>
                </div>
              </div>

              <div className="surface" style={{ padding: 28 }}>
                <div className="surface__num">CONTACT / 02</div>
                <div className="surface__title">Studio &amp; mailing</div>
                <p className="surface__copy">2410 N Florida Ave<br/>Tampa, FL 33602</p>
                <div style={{ marginTop: 16, fontSize: 13, fontFamily: "var(--mono)", color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  By appointment — call ahead
                </div>
              </div>

              <div className="surface surface--dark" style={{ padding: 28 }}>
                <div className="surface__num" style={{ color: "var(--gray-400)" }}>CREDENTIALS</div>
                <div style={{ display: "grid", gap: 14, marginTop: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--gray-400)", fontFamily: "var(--mono)", fontSize: 12 }}>CGC</span>
                    <span style={{ fontWeight: 600 }}>1536878</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--gray-400)", fontFamily: "var(--mono)", fontSize: 12 }}>CCC</span>
                    <span style={{ fontWeight: 600 }}>1337466</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--gray-400)", fontFamily: "var(--mono)", fontSize: 12 }}>Coverage</span>
                    <span style={{ fontWeight: 600 }}>$2M GL / WC</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--gray-400)", fontFamily: "var(--mono)", fontSize: 12 }}>BBB</span>
                    <span style={{ fontWeight: 600 }}>A+ accredited</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right: form */}
            <div className="surface" style={{ padding: 40 }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "80px 20px" }}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--blue-500)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16 }}>
                    BRIEF / RECEIVED
                  </div>
                  <h2 style={{ fontSize: 40, letterSpacing: "-0.025em", fontWeight: 700, marginBottom: 18 }}>Thanks, {form.name.split(' ')[0] || 'there'}.</h2>
                  <p style={{ fontSize: 17, color: "var(--gray-700)", maxWidth: "44ch", margin: "0 auto" }}>
                    We got your brief and you'll hear back directly from Ernesto within the same business day during Florida working hours. If you sent this on a weekend, expect Monday morning.
                  </p>
                  <div style={{ marginTop: 32, display: "inline-flex", gap: 12 }}>
                    <a className="btn btn-primary" href="portfolio.html">Browse projects <Arrow /></a>
                    <a className="btn btn-secondary" href="blog.html">Read the journal</a>
                  </div>
                </div>
              ) : (
                <form className="form" onSubmit={submit}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                    PROJECT BRIEF / 01
                  </div>
                  <h2 style={{ fontSize: 32, letterSpacing: "-0.025em", fontWeight: 700, marginBottom: 32 }}>
                    Five fields. Two minutes.
                  </h2>

                  <div className="row2">
                    <div className="field">
                      <label>Full name {errors.name && <span style={{ color: "#e74c3c" }}>· {errors.name}</span>}</label>
                      <input type="text" placeholder="Jane Doe" value={form.name} onChange={(e) => update("name", e.target.value)} />
                    </div>
                    <div className="field">
                      <label>Email {errors.email && <span style={{ color: "#e74c3c" }}>· {errors.email}</span>}</label>
                      <input type="email" placeholder="jane@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
                    </div>
                  </div>

                  <div className="row2">
                    <div className="field">
                      <label>Phone {errors.phone && <span style={{ color: "#e74c3c" }}>· {errors.phone}</span>}</label>
                      <input type="tel" placeholder="(813) 555-0100" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                    </div>
                    <div className="field">
                      <label>Approximate budget</label>
                      <select value={form.budget} onChange={(e) => update("budget", e.target.value)}>
                        <option value="">Pick a range</option>
                        <option>Under $50k</option>
                        <option>$50k – $150k</option>
                        <option>$150k – $350k</option>
                        <option>$350k – $750k</option>
                        <option>$750k+</option>
                        <option>Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label>Project type {errors.service && <span style={{ color: "#e74c3c" }}>· {errors.service}</span>}</label>
                    <div className="choice-grid">
                      {SERVICES_OPTIONS.map(o => (
                        <button type="button" key={o.v}
                          className={"choice" + (form.service === o.v ? " on" : "")}
                          onClick={() => update("service", o.v)}>
                          <span className="s">{form.service === o.v ? "SELECTED" : "OPTION"}</span>
                          <span className="t">{o.t}</span>
                          <span style={{ fontSize: 12, color: form.service === o.v ? "var(--gray-300)" : "var(--gray-500)" }}>{o.s}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field">
                    <label>Project brief {errors.brief && <span style={{ color: "#e74c3c" }}>· {errors.brief}</span>}</label>
                    <textarea placeholder="Tell us what you're planning — scope, location, timeline. No pressure to know everything; we'll fill in the gaps on the call." value={form.brief} onChange={(e) => update("brief", e.target.value)} />
                    <span className="hint">We read every brief. The more specific you are, the more specific our first call.</span>
                  </div>

                  <button className="btn btn-primary" type="submit" disabled={sending} style={{ justifySelf: "start", marginTop: 8, opacity: sending ? 0.6 : 1 }}>
                    {sending ? "Sending…" : "Send brief"} <Arrow />
                  </button>

                  <p className="hint" style={{ marginTop: 8 }}>
                    We typically respond the same business day during Florida working hours. Your information is never shared.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--bg">
        <div className="wrap">
          <div className="section__head" style={{ marginBottom: 48 }}>
            <div>
              <span className="eyebrow">RESPONSE TIMES / TRANSPARENT</span>
              <h2 className="section__title" style={{ marginTop: 16 }}>What happens after you send.</h2>
            </div>
            <p className="h-lead">
              No black-box waiting. Here's the literal timeline from brief submission through written proposal.
            </p>
          </div>
          <div className="process__list" style={{ background: "var(--paper)", borderTop: "1px solid var(--hairline)" }}>
            {[
              { num: "T + 1 hr", t: "Brief reviewed", c: "Ernesto reads your brief personally and sends a confirmation email — not a templated auto-reply." },
              { num: "T + 1 day", t: "Discovery call", c: "30-minute scheduled call with the principal directly: scope clarification, timeline alignment, ballpark sanity-check." },
              { num: "T + 5 days", t: "Free site walk", c: "We come to your site, take measurements, photos, and notes. You meet Ernesto in person." },
              { num: "T + 14 days", t: "Written proposal", c: "Detailed scope, line-item pricing, schedule, and milestone payment plan. No pressure to sign." },
            ].map(s => (
              <div className="process__step" key={s.num} style={{ borderColor: "var(--hairline)", color: "var(--ink)" }}>
                <span className="num">{s.num}</span>
                <div className="title" style={{ color: "var(--ink)" }}>{s.t}</div>
                <div className="copy" style={{ color: "var(--gray-700)" }}>{s.c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ContactApp />);
