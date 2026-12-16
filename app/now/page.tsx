import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import More from "@/components/More";

export const metadata: Metadata = { title: "Now", description: "What Bismark is learning and building right now." };

const NOW = [
  { tag: "studying", name: "CompTIA A+ Core 1", text: "Hardware, networking, mobile devices, virtualisation and troubleshooting. Sitting the exam in December, with Core 2 to follow." },
  { tag: "building", name: "Home lab, next stage", text: "A domain-joined staff PC to test from the user’s side, then Microsoft 365 and Entra ID: cloud accounts, licences and MFA." },
  { tag: "looking", name: "My first IT support role", text: "First line service desk or desktop support in London, office-based or hybrid. Available immediately." },
];

export default function Now() {
  return (
    <>
      <Nav />
      <header className="wrap" style={{ paddingTop: 128 }}>
        <h1 className="display h-l">Now</h1>
        <p className="lede" style={{ marginTop: 24, maxWidth: 680 }}>
          What I’m working on this month. Updated as things change.
        </p>
      </header>

      <section className="wrap section" style={{ paddingTop: 96 }}>
        <div className="rule-top">
          {NOW.map((n) => (
            <div className="list-row" key={n.name}>
              <div>
                <div className="tag">{n.tag}</div>
                <h3 style={{ marginTop: 8 }}>{n.name}</h3>
              </div>
              <p className="body">{n.text}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32 }}><More href="/homelab">See the home lab so far</More></div>
      </section>

      <section className="wrap section" style={{ paddingTop: 112 }}>
        <h2 className="display h-s">Already have</h2>
        <div className="rule-top" style={{ marginTop: 32 }}>
          <div className="list-row">
            <h3>AWS Certified Cloud Practitioner</h3>
            <p className="body">September 2025.</p>
          </div>
          <div className="list-row">
            <h3>BSc (Hons) Computer Science</h3>
            <p className="body">University of Surrey, 2026.</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
