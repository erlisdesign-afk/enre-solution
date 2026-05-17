/* Client Portal (profile) — logged-in interactive view */

const PORTAL_TABS = [
  { id: "overview",   label: "Overview",        n: "01" },
  { id: "project",    label: "My project",      n: "02" },
  { id: "billing",    label: "Billing",         n: "03" },
  { id: "payments",   label: "Payment methods", n: "04" },
  { id: "membership", label: "Membership",      n: "05" },
  { id: "personal",   label: "Personal info",   n: "06" },
  { id: "password",   label: "Change password", n: "07" },
];

function Overview() {
  return (
    <>
      <div className="portal__row">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
          <div>
            <h3>Welcome back, John</h3>
            <p className="sub">Your Palmetto second-story is currently in Phase 3 — Build.</p>
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Last update · 2 hours ago
          </div>
        </div>
        <div className="proj-tracker">
          <div className="proj-tracker__item done">
            <div className="proj-tracker__num">P / 01</div>
            <div>
              <div className="proj-tracker__t">Discovery</div>
              <div className="proj-tracker__d">Site walk completed · Scope signed</div>
            </div>
            <div className="proj-tracker__date">Closed Feb 14</div>
          </div>
          <div className="proj-tracker__item done">
            <div className="proj-tracker__num">P / 02</div>
            <div>
              <div className="proj-tracker__t">Design &amp; permit</div>
              <div className="proj-tracker__d">Permit CGC1536878 issued · Structural reviewed</div>
            </div>
            <div className="proj-tracker__date">Closed Apr 02</div>
          </div>
          <div className="proj-tracker__item active">
            <div className="proj-tracker__num">P / 03</div>
            <div>
              <div className="proj-tracker__t">Build · in progress (62%)</div>
              <div className="proj-tracker__d">Framing complete · Envelope tight · MEP rough-in this week</div>
            </div>
            <div className="proj-tracker__date">Active</div>
          </div>
          <div className="proj-tracker__item">
            <div className="proj-tracker__num">P / 04</div>
            <div>
              <div className="proj-tracker__t">Closeout</div>
              <div className="proj-tracker__d">Final inspections, warranty packet, lien releases</div>
            </div>
            <div className="proj-tracker__date">Est. Aug 20</div>
          </div>
        </div>
      </div>

      <div className="portal__row">
        <h3>Next milestones</h3>
        <p className="sub">Three upcoming dates on your calendar.</p>
        <div style={{ display: "grid", gap: 8 }}>
          {[
            { d: "May 21", t: "Weekly walkthrough", w: "Ernesto Carbonell · On site 10am" },
            { d: "May 28", t: "MEP rough-in inspection", w: "City inspector · Pass/fail by EOD" },
            { d: "Jun 04", t: "Insulation walk", w: "Energy code review · Ernesto Carbonell" },
          ].map(m => (
            <div key={m.t} style={{ display: "grid", gridTemplateColumns: "80px 1fr auto", gap: 16, padding: "14px 16px", background: "var(--bg)", alignItems: "center" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--blue-700)", textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600 }}>{m.d}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{m.t}</div>
                <div style={{ fontSize: 13, color: "var(--gray-700)" }}>{m.w}</div>
              </div>
              <a href="#" style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--blue-500)", textTransform: "uppercase", letterSpacing: "0.04em" }}>Add to cal ↗</a>
            </div>
          ))}
        </div>
      </div>

      <div className="portal__row">
        <h3>Latest site logs</h3>
        <p className="sub">Daily updates from your PM. Photos, status, blockers.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {["addition-2.jpg", "addition-3.jpg", "addition-4.jpg"].map(f => (
            <div key={f} style={{ aspectRatio: "4/3", background: "var(--bg)", overflow: "hidden", position: "relative" }}>
              <img src={"images/projects/" + f} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", left: 12, bottom: 12, background: "rgba(10,14,20,0.8)", color: "white", fontFamily: "var(--mono)", fontSize: 11, padding: "5px 10px", letterSpacing: "0.04em" }}>
                May 17 · 3:42 PM
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18 }}>
          <a href="#" className="btn btn-ghost" style={{ padding: "8px 0" }}>View all 84 site photos <Arrow /></a>
        </div>
      </div>
    </>
  );
}

function Billing() {
  return (
    <>
      <div className="portal__row">
        <h3>Project budget</h3>
        <p className="sub">Palmetto second-story addition · contracted $192,400</p>
        <div style={{ marginTop: 8, padding: 24, background: "var(--ink)", color: "white" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray-400)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>BILLED TO DATE</div>
              <div className="tab" style={{ fontSize: 48, fontWeight: 700, letterSpacing: "-0.03em" }}>$118,200<span style={{ fontSize: 18, color: "var(--blue-300)" }}> / $192,400</span></div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray-400)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>PROGRESS</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "var(--blue-300)" }}>61.4%</div>
            </div>
          </div>
          <div style={{ marginTop: 20, height: 6, background: "rgba(255,255,255,0.1)", position: "relative" }}>
            <div style={{ width: "61.4%", height: "100%", background: "var(--blue-500)" }} />
          </div>
        </div>
      </div>

      <div className="portal__row">
        <h3>Invoices &amp; draws</h3>
        <p className="sub">All invoices stored with original signed change orders.</p>
        <div style={{ borderTop: "1px solid var(--hairline)" }}>
          {[
            { n: "INV-08", date: "May 10, 2026", desc: "Draw 4 · Framing complete + MEP rough-in start", amt: "$34,200", status: "Paid" },
            { n: "INV-07", date: "Apr 12, 2026", desc: "Draw 3 · Foundation + framing 50%",            amt: "$28,500", status: "Paid" },
            { n: "INV-06", date: "Mar 14, 2026", desc: "Draw 2 · Permit issued + demolition",          amt: "$22,000", status: "Paid" },
            { n: "INV-05", date: "Feb 14, 2026", desc: "Draw 1 · Deposit on contract execution",       amt: "$19,240", status: "Paid" },
            { n: "INV-09", date: "Jun 10, 2026", desc: "Draw 5 · MEP complete + insulation",           amt: "$14,260", status: "Upcoming" },
          ].map(i => (
            <div key={i.n} style={{ display: "grid", gridTemplateColumns: "80px 110px 1fr 110px 90px 60px", gap: 16, padding: "16px 0", borderBottom: "1px solid var(--hairline)", alignItems: "center", fontSize: 14 }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gray-500)" }}>{i.n}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gray-700)" }}>{i.date}</div>
              <div>{i.desc}</div>
              <div className="tab" style={{ fontWeight: 600, textAlign: "right" }}>{i.amt}</div>
              <div>
                <span style={{
                  fontFamily: "var(--mono)", fontSize: 10, padding: "4px 8px",
                  background: i.status === "Paid" ? "var(--blue-50)" : "var(--bg)",
                  color: i.status === "Paid" ? "var(--blue-700)" : "var(--gray-700)",
                  textTransform: "uppercase", letterSpacing: "0.06em",
                }}>{i.status}</span>
              </div>
              <a href="#" style={{ fontSize: 12, color: "var(--blue-700)", textAlign: "right" }}>PDF ↓</a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function PaymentMethods() {
  return (
    <div className="portal__row">
      <h3>Payment methods</h3>
      <p className="sub">ACH preferred for draws over $5,000 — saves 2.9% in processing.</p>
      <div style={{ display: "grid", gap: 8 }}>
        {[
          { t: "ACH · Bank of America ····3421", s: "Default · Used for last 4 draws", on: true },
          { t: "Visa ending in 4242",            s: "Backup · Last used Feb 14",       on: false },
          { t: "Check by mail",                  s: "Available on request",            on: false },
        ].map(p => (
          <div key={p.t} style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 16, padding: 18, border: "1px solid var(--hairline)", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600 }}>{p.t}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 2 }}>{p.s}</div>
            </div>
            {p.on && <span style={{ fontFamily: "var(--mono)", fontSize: 10, padding: "5px 9px", background: "var(--ink)", color: "white", textTransform: "uppercase", letterSpacing: "0.06em" }}>Default</span>}
            <a href="#" style={{ fontSize: 13, color: "var(--gray-700)" }}>Edit</a>
          </div>
        ))}
      </div>
      <a href="#" className="btn btn-secondary" style={{ marginTop: 16 }}>+ Add payment method</a>
    </div>
  );
}

function Personal() {
  const [vals, setVals] = React.useState({
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "(813) 555-0142",
    address: "412 Riverside Dr, Palmetto, FL 34221",
  });
  function up(k, v) { setVals({ ...vals, [k]: v }); }
  return (
    <div className="portal__row">
      <h3>Personal information</h3>
      <p className="sub">Used for invoicing, lien releases, and certificates of insurance.</p>
      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <div className="row2">
          <div className="field"><label>Full name</label><input value={vals.name} onChange={(e) => up("name", e.target.value)} /></div>
          <div className="field"><label>Email</label><input type="email" value={vals.email} onChange={(e) => up("email", e.target.value)} /></div>
        </div>
        <div className="row2">
          <div className="field"><label>Phone</label><input value={vals.phone} onChange={(e) => up("phone", e.target.value)} /></div>
          <div className="field"><label>Service address</label><input value={vals.address} onChange={(e) => up("address", e.target.value)} /></div>
        </div>
        <button className="btn btn-primary" type="submit" style={{ justifySelf: "start" }}>Save changes <Arrow /></button>
      </form>
    </div>
  );
}

function Password() {
  return (
    <div className="portal__row">
      <h3>Change password</h3>
      <p className="sub">Minimum 12 characters. We require a number and a symbol.</p>
      <form className="form" onSubmit={(e) => e.preventDefault()} style={{ maxWidth: 480 }}>
        <div className="field"><label>Current password</label><input type="password" placeholder="••••••••" /></div>
        <div className="field"><label>New password</label><input type="password" placeholder="At least 12 characters" /></div>
        <div className="field"><label>Confirm new password</label><input type="password" /></div>
        <button className="btn btn-primary" type="submit" style={{ justifySelf: "start" }}>Update password <Arrow /></button>
      </form>
    </div>
  );
}

function Membership() {
  return (
    <div className="portal__row">
      <h3>Care plan</h3>
      <p className="sub">Optional annual maintenance plan for warranted projects.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 8 }}>
        {[
          { t: "Standard care · $0/yr", on: true, l: ["12-month workmanship warranty", "Annual roof inspection", "Email response within 24h"] },
          { t: "Plus care · $480/yr",  on: false, l: ["Everything in Standard", "Bi-annual full property walk", "Priority same-day response", "Discounted hourly handyman"] },
        ].map(p => (
          <div key={p.t} style={{ border: "1px solid var(--hairline)", padding: 24, background: p.on ? "var(--blue-50)" : "var(--paper)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 18 }}>{p.t}</div>
              {p.on && <span style={{ fontFamily: "var(--mono)", fontSize: 10, padding: "4px 8px", background: "var(--blue-500)", color: "white", textTransform: "uppercase", letterSpacing: "0.06em" }}>Active</span>}
            </div>
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
              {p.l.map(x => (
                <li key={x} style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--gray-700)" }}>
                  <span style={{ width: 6, height: 6, background: "var(--blue-500)", marginTop: 8, flexShrink: 0 }} />
                  {x}
                </li>
              ))}
            </ul>
            {!p.on && <a href="#" className="btn btn-primary" style={{ marginTop: 20 }}>Upgrade to Plus <Arrow /></a>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectView() {
  return (
    <div className="portal__row">
      <h3>My project · Palmetto second-story</h3>
      <p className="sub">All documents, plans, change orders and warranties in one place.</p>
      <div className="portal__kv" style={{ marginBottom: 32 }}>
        <div><div className="k">Project ID</div><div className="v">ERN-2026-0042</div></div>
        <div><div className="k">Principal</div><div className="v">Ernesto Carbonell</div></div>
        <div><div className="k">Start date</div><div className="v">Feb 14, 2026</div></div>
        <div><div className="k">Est. closeout</div><div className="v">Aug 20, 2026</div></div>
        <div><div className="k">Permit number</div><div className="v">P26-08841</div></div>
        <div><div className="k">Contract value</div><div className="v">$192,400</div></div>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {[
          { t: "Master scope of work · v3.2", d: "Signed Feb 14, 2026", sz: "PDF · 2.1 MB" },
          { t: "Approved permit set · architectural", d: "Issued Apr 02, 2026", sz: "PDF · 14 MB" },
          { t: "Structural engineering · steel beam transfer", d: "Stamped Mar 18, 2026", sz: "PDF · 8.4 MB" },
          { t: "Change order 02 · client-requested closet add", d: "Signed Apr 28, 2026", sz: "PDF · 720 KB" },
          { t: "Certificate of insurance · current", d: "Valid through Dec 31, 2026", sz: "PDF · 320 KB" },
        ].map(d => (
          <div key={d.t} style={{ display: "grid", gridTemplateColumns: "1fr auto auto", gap: 16, padding: 16, border: "1px solid var(--hairline)", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14.5 }}>{d.t}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 4 }}>{d.d}</div>
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--gray-500)" }}>{d.sz}</div>
            <a href="#" style={{ fontSize: 13, color: "var(--blue-700)" }}>Download ↓</a>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileApp() {
  const [tab, setTab] = React.useState("overview");

  const view = {
    overview: <Overview />,
    project: <ProjectView />,
    billing: <Billing />,
    payments: <PaymentMethods />,
    membership: <Membership />,
    personal: <Personal />,
    password: <Password />,
  }[tab];

  return (
    <Page current="profile.html">
      <PageHero
        breadcrumb={[{ label: "Erne", href: "index.html" }, { label: "Client portal" }]}
        eyebrow="LOGGED IN · JOHN SMITH"
        title={<>Client <span className="it">portal.</span></>}
        lead="Every project document, draw schedule, change order and site log in one place. Updated daily by your PM."
        light
      />

      <section style={{ background: "var(--bg)", paddingBottom: "var(--section-pad)" }}>
        <div className="wrap">
          <div className="portal">
            <aside className="portal__side">
              <div className="portal__user">
                <div className="portal__avatar">JS</div>
                <div>
                  <div className="name">John Smith</div>
                  <div className="role">Palmetto · Client #042</div>
                </div>
              </div>
              <nav className="portal__nav">
                {PORTAL_TABS.map(t => (
                  <a key={t.id} href="#"
                     onClick={(e) => { e.preventDefault(); setTab(t.id); }}
                     className={tab === t.id ? "on" : ""}>
                    <span>{t.label}</span>
                    <span className="n">{t.n}</span>
                  </a>
                ))}
              </nav>
              <div className="portal__sign">
                <a href="#" style={{ color: "var(--gray-700)" }}>Sign out ↗</a>
              </div>
            </aside>

            <div className="portal__main">
              {view}
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<ProfileApp />);
