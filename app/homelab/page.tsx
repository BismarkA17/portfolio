import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import More from "@/components/More";
import CountUp from "@/components/CountUp";
import { asset, site } from "@/lib";

export const metadata: Metadata = {
  title: "IT Support Home Lab",
  description: "A 50-person company network built in Azure and supported like a real service desk: Active Directory, Group Policy, file permissions, DHCP, printing and documented tickets.",
};

const TICKETS = [
  { id: "TICKET-002", problem: "Account locked out.", cause: "Six failed logins tripped the lockout policy.", fix: "Confirmed with PowerShell, unlocked in Active Directory Users and Computers, checked it stayed unlocked." },
  { id: "TICKET-003", problem: "A salesperson is leaving.", cause: "Routine offboarding.", fix: "Ran the leaver script: account disabled, groups removed, moved to Disabled Users. Disabled, not deleted, to keep the audit trail." },
  { id: "TICKET-004", problem: "“Access denied” on the Finance share. Colleagues are fine.", cause: "The user had dropped out of the SG-Finance group.", fix: "Added back to the group, confirmed with Effective Access, then had them sign out and in." },
  { id: "TICKET-005", problem: "A caller asks for a locked account to be unlocked.", cause: "The account belonged to a disabled leaver.", fix: "Didn’t unlock it. Checked the lockout source in Event Viewer (event 4740) and escalated it as a possible security issue." },
  { id: "TICKET-006", problem: "The whole team has lost the S: drive. Internet still works.", cause: "The DNS Server service on DC01 had stopped.", fix: "Ping by IP worked, nslookup failed. Restarted DNS, checked the logs and set service recovery options." },
];

const POLICIES = [
  { k: "Drive maps", v: "Each department gets its own S: drive, targeted by security group." },
  { k: "File permissions", v: "Five department shares, locked down with NTFS permissions so staff only see their own." },
  { k: "Passwords", v: "12-character minimum. Five wrong attempts locks the account for 10 minutes." },
  { k: "Desktop standards", v: "Control Panel restricted, 10-minute screen lock, logon banner." },
  { k: "USB storage", v: "Blocked on company machines." },
  { k: "Printers", v: "Two shared printers, deployed to Finance and Operations automatically." },
];

const SCRIPTS = [
  { name: "deploy-lab.sh", text: "Builds the Azure network, firewall rules and DC01, then promotes it to a domain controller." },
  { name: "New-XoticUsers.ps1", text: "Creates the department structure, security groups and 50 users from a spreadsheet." },
  { name: "Remove-XoticLeaver.ps1", text: "Offboards a leaver in one step." },
  { name: "Set-XoticAccess.ps1", text: "File shares, permissions and the Group Policies above." },
  { name: "Set-XoticServices.ps1", text: "DHCP scope and reservations, print server and printer deployment." },
  { name: "stop-lab.sh", text: "Shuts everything down so the lab only costs money while I’m using it." },
];

const DOCS = [
  { tag: "knowledge base", name: "My S: drive is missing" },
  { tag: "knowledge base", name: "My account keeps locking" },
  { tag: "knowledge base", name: "“Can’t find server” (DNS)" },
  { tag: "runbook", name: "New starter setup" },
  { tag: "runbook", name: "Leaver offboarding" },
];

const SKILLS = [
  "Active Directory", "Group Policy", "Windows Server 2022", "NTFS and share permissions", "DNS", "DHCP",
  "Print server", "PowerShell", "Event Viewer", "Azure VMs and networking", "Azure CLI", "Ticket handling and escalation",
];

export default function HomeLab() {
  return (
    <>
      <div className="subnav">
        <div className="wrap inner">
          <Link href="/" className="title">Home Lab</Link>
          <div className="links">
            <a href="#network">Network</a>
            <a href="#tickets">Tickets</a>
            <a href="#policies">Policies</a>
            <a href="#scripts">Scripts</a>
            <a className="btn btn-accent btn-sm" href={site.homelabRepo}>View on GitHub</a>
          </div>
        </div>
      </div>

      <header className="wrap" style={{ paddingTop: 136, textAlign: "center" }}>
        <h1 className="display h-xl" style={{ letterSpacing: "-0.05em" }}>Xotic Inc.</h1>
        <p style={{ margin: "24px auto 0", maxWidth: 760, fontSize: "clamp(22px, 3vw, 32px)", lineHeight: 1.25, fontWeight: 500, letterSpacing: "-0.02em", color: "var(--text-2)" }}>
          A 50-person logistics company that doesn’t exist.<br />Its IT does, and I run it.
        </p>
        <p className="body" style={{ margin: "24px auto 0", maxWidth: 620 }}>
          I built a small-company network in Microsoft Azure to practise first and second line support end to end:
          accounts, permissions, Group Policy, DNS, DHCP, printing, and tickets written up properly.
        </p>
      </header>

      <section id="network" className="wrap" style={{ paddingTop: 96 }}>
        <div className="net">
          <div className="net-grid">
            <div className="net-site">
              <div className="where">uk south · 10.0.1.0/24</div>
              <h3>Office network</h3>
              <div className="net-box">
                <div className="name">DC01 <span className="dim" style={{ fontWeight: 400 }}>· Windows Server 2022</span></div>
                <ul>
                  <li>Active Directory and DNS</li>
                  <li>DHCP</li>
                  <li>Department file shares</li>
                  <li>Print server</li>
                </ul>
              </div>
            </div>
            <div className="net-link" aria-label="The two networks are joined by VNet peering">
              <span>vnet peering</span>
              <div className="wire" aria-hidden="true"><span /></div>
            </div>
            <div className="net-site">
              <div className="where">uk west · 10.1.0.0/16</div>
              <h3>Branch network</h3>
              <div className="net-box">
                <div className="name">Branch subnet</div>
                <ul>
                  <li>Uses DC01 for DNS</li>
                  <li>Second site, as a real branch office would be</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="net-admin">
            <span>Remote admin over RDP, allowed from approved IPs only</span>
            <span>Nightly auto-shutdown and budget alerts</span>
          </div>
        </div>
      </section>

      <section className="wrap section" style={{ textAlign: "center" }}>
        <div style={{ margin: "0 auto", maxWidth: 900, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, textAlign: "left" }}>
          <div>
            <div className="big-n"><CountUp to={50} /></div>
            <p className="body" style={{ marginTop: 8 }}>staff accounts across Sales, Finance, HR, IT and Operations.</p>
          </div>
          <div>
            <div className="big-n"><CountUp to={6} /></div>
            <p className="body" style={{ marginTop: 8 }}>support tickets reproduced, fixed and written up so far.</p>
          </div>
          <div>
            <div className="big-n"><CountUp to={5} /></div>
            <p className="body" style={{ marginTop: 8 }}>department file shares, each locked to its own team.</p>
          </div>
        </div>
      </section>

      <section id="tickets" className="wrap section">
        <h2 className="display h-m">Every ticket,<br /><span className="dim">start to finish.</span></h2>
        <p className="body" style={{ marginTop: 24, maxWidth: 640, fontSize: 21 }}>
          Each problem was reproduced in the lab, diagnosed from the symptoms, fixed, and documented the way a service desk would expect.
        </p>
        <div className="rule-top" style={{ marginTop: 64 }}>
          {TICKETS.map((t) => (
            <div className="ticket" key={t.id}>
              <div className="tag" style={{ paddingTop: 2 }}>{t.id.toLowerCase()}</div>
              <div><span className="k">Reported</span>{t.problem}</div>
              <div style={{ color: "var(--text-2)" }}><span className="k">Cause</span>{t.cause}</div>
              <div style={{ color: "var(--text-2)" }}><span className="k">Fix</span>{t.fix}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="display h-m">Sometimes the right fix<br /><span className="dim">is saying no.</span></h2>
        <p className="body" style={{ marginTop: 24, maxWidth: 680, fontSize: 21 }}>
          TICKET-005 looked routine: unlock an account. But the account belonged to someone who had already left. Unlocking it
          would have handed a leaver’s access to whoever was on the phone. So I checked where the lockouts were coming from and escalated it instead.
        </p>
      </section>

      <section id="policies" className="wrap section">
        <h2 className="display h-m">The right access,<br /><span className="dim">for the right people.</span></h2>
        <div className="specs">
          {POLICIES.map((p) => (
            <div className="spec" key={p.k}>
              <div className="label dim">{p.k}</div>
              <div>{p.v}</div>
            </div>
          ))}
        </div>
        <div className="shots" style={{ marginTop: 72 }}>
          <figure className="shot">
            <img src={asset("/homelab/access-finance.webp")} alt="Effective Access on the Finance share for a Finance user, showing modify rights" loading="lazy" />
            <figcaption>A Finance user on the Finance share: can read, write and delete, but not change permissions.</figcaption>
          </figure>
          <figure className="shot">
            <img src={asset("/homelab/access-sales.webp")} alt="Effective Access on the Finance share for a Sales user, showing everything denied" loading="lazy" />
            <figcaption>A Sales user on the same share: denied everything.</figcaption>
          </figure>
          <figure className="shot">
            <img src={asset("/homelab/gpmc.webp")} alt="Group Policy Management showing policies linked at the domain, users and computers levels" loading="lazy" />
            <figcaption>Group Policies linked at the right level: domain, staff, and computers.</figcaption>
          </figure>
          <figure className="shot">
            <img src={asset("/homelab/dhcp.webp")} alt="DHCP console showing the scope and printer reservations" loading="lazy" />
            <figcaption>The DHCP scope, with fixed addresses reserved for the printers.</figcaption>
          </figure>
        </div>
      </section>

      <section id="scripts" className="wrap section">
        <h2 className="display h-m">Scripted,<br /><span className="dim">so it can be rebuilt.</span></h2>
        <div className="rule-top" style={{ marginTop: 64 }}>
          {SCRIPTS.map((s) => (
            <div className="fail-row" key={s.name}>
              <div className="mono">{s.name}</div>
              <div style={{ color: "var(--text-2)" }}>{s.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="display h-m">Written down,<br /><span className="dim">so the next person can fix it.</span></h2>
        <div className="rule-top" style={{ marginTop: 64 }}>
          {DOCS.map((d) => (
            <div className="list-row" key={d.name}>
              <div className="tag">{d.tag}</div>
              <h3>{d.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2 className="display h-s">Next up</h2>
        <div className="rule-top" style={{ marginTop: 32 }}>
          <div className="list-row">
            <h3>A staff PC on the domain</h3>
            <p className="body">To test everything from an end user’s side. Waiting on Azure capacity in the UK regions.</p>
          </div>
          <div className="list-row">
            <h3>Microsoft 365 and Entra ID</h3>
            <p className="body">Cloud accounts, licences, MFA and shared mailboxes.</p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="display h-s">Skills practised</h2>
        <div className="chips" style={{ marginTop: 32 }}>
          {SKILLS.map((s) => <span key={s}>{s}</span>)}
        </div>
      </section>

      <section className="wrap section" style={{ textAlign: "center" }}>
        <h2 className="display h-m" style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>See the full write-up.</h2>
        <p className="body" style={{ margin: "16px auto 0", maxWidth: 560 }}>Scripts, ticket notes, knowledge-base articles and a log of every session.</p>
        <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: "16px 32px", justifyContent: "center", alignItems: "center" }}>
          <a className="btn btn-accent" href={site.homelabRepo}>Open on GitHub</a>
          <More href="/">Back to home</More>
        </div>
      </section>

      <Footer left="IT Support Home Lab · Nov 2026 to present" />
    </>
  );
}
