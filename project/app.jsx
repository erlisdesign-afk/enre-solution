/* Home page entry */

const MARQUEE = [
  "CGC1536878", "Certified General Contractor",
  "CCC1337466", "Certified Roofing Contractor",
  "10+ Years experience", "Florida statewide",
  "Bilingual EN · ES", "One point of contact",
  "AutoCAD · SketchUp", "Total accountability",
];

function HomeApp() {
  return (
    <Page current="index.html">
      <HomeHero />
      <Marquee items={MARQUEE} />
      <HomeStats />
      <HomeServices />
      <HomeProjects />
      <HomeModel />
      <HomeQuote />
      <CTAStrip />
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<HomeApp />);
