import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import More from "@/components/More";
import CountUp from "@/components/CountUp";
import { site } from "@/lib";

export default function Home() {
  return (
    <>
      <Nav />

      <header className="wrap" style={{ paddingTop: 128, paddingBottom: 112 }}>
        <h1 className="display h-l">Hi, I’m Bismark.</h1>
        <p className="lede" style={{ marginTop: 32, maxWidth: 720 }}>
          Computer Science graduate from the University of Surrey, starting my career in IT support in London.
          I work hands-on with Active Directory, Group Policy, Windows Server and Azure, and I like finding the actual
          cause of a problem, not just a workaround.
        </p>
        <p className="lede" style={{ marginTop: 20, maxWidth: 720 }}>
          My flagship project is an IT support home lab: a 50-person company network I built in Azure and run like a
          real service desk, with tickets, fixes and knowledge-base articles.
        </p>
        <div style={{ marginTop: 28 }}><More href="/homelab">Take a look at the home lab</More></div>
      </header>

      <section className="wrap">
        <div className="tile" style={{ paddingTop: 80, paddingBottom: 64, textAlign: "center" }}>
          <h2 className="display h-m">IT Support Home Lab</h2>
          <p className="lede" style={{ margin: "16px auto 0", maxWidth: 600 }}>
            A 50-person company, built in Azure. Supported like the real thing.
          </p>
          <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: "12px 32px", justifyContent: "center" }}>
            <More href="/homelab">Learn more</More>
            <More href={site.homelabRepo}>View on GitHub</More>
          </div>

          <div className="pipe" aria-hidden="true">
            <div className="pipe-track"><span className="pipe-dot" /></div>
            <div className="pipe-labels">
              <span>reported</span><span>logged</span><span>diagnosed</span><span>fixed</span><span>documented</span>
            </div>
          </div>

          <div className="stats" style={{ marginTop: 72 }}>
            <div>
              <div className="stat-n"><CountUp to={50} /></div>
              <div className="label" style={{ marginTop: 4 }}>staff accounts in Active Directory</div>
            </div>
            <div>
              <div className="stat-n"><CountUp to={5} /></div>
              <div className="label" style={{ marginTop: 4 }}>departments with their own access</div>
            </div>
            <div>
              <div className="stat-n"><CountUp to={2} /></div>
              <div className="label" style={{ marginTop: 4 }}>sites joined into one network</div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid-2" style={{ marginTop: 16 }}>
        <div className="tile" style={{ minHeight: 300, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
          <div>
            <div className="label">Monitoring and alerting</div>
            <h3 className="display h-s" style={{ marginTop: 8 }}>PulseWatch</h3>
            <p className="body" style={{ marginTop: 12, maxWidth: 420, fontSize: 18 }}>
              Watches a live service on AWS, raises an incident when something looks wrong, and tracks it from open to
              resolved. Over 66 days it caught 96.8% of test faults and never lost a message, even when I crashed parts of it on purpose.
            </p>
          </div>
          <More href="/pulsewatch">Learn more</More>
        </div>
        <div className="tile" style={{ minHeight: 300, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
          <div>
            <div className="label">Data and SQL</div>
            <h3 className="display h-s" style={{ marginTop: 8 }}>Retail Analytics</h3>
            <p className="body" style={{ marginTop: 12, maxWidth: 420, fontSize: 18 }}>
              Cleaned over a million real retail orders and used SQL to find where the revenue comes from, and where it leaks.
            </p>
          </div>
          <More href="/analytics">Learn more</More>
        </div>
      </section>

      <section className="wrap grid-2" style={{ marginTop: 16 }}>
        <div className="tile" style={{ minHeight: 260, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
          <div>
            <div className="label">Now</div>
            <h3 className="display h-s" style={{ marginTop: 8 }}>CompTIA A+</h3>
            <p className="body" style={{ marginTop: 12, maxWidth: 420, fontSize: 18 }}>
              Preparing for Core 1, alongside the next stage of the home lab.
            </p>
          </div>
          <More href="/now">See what I’m working on</More>
        </div>
        <div className="tile" style={{ minHeight: 260, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 32 }}>
          <div>
            <div className="label">Ideas</div>
            <h3 className="display h-s" style={{ marginTop: 8 }}>Things I want to build next.</h3>
            <p className="body" style={{ marginTop: 12, maxWidth: 420, fontSize: 18 }}>
              If one of them overlaps with something you’re working on, I’d like to hear about it.
            </p>
          </div>
          <More href="/ideas">Read the list</More>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 128, textAlign: "center" }}>
        <h3 className="display h-m" style={{ fontSize: "clamp(32px, 5vw, 48px)" }}>Hiring for first line support?</h3>
        <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center", alignItems: "center" }}>
          <a className="btn btn-light" href={site.cv} target="_blank" rel="noopener">Download CV</a>
          <a className="more" href={`mailto:${site.email}`} style={{ padding: "16px 8px" }}>
            Email me <span className="chev" aria-hidden="true">›</span>
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
