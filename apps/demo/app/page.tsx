import Link from "next/link";
import { demoMetrics } from "@safeharbor/contracts";

const areas = [
  { eyebrow: "PREPARE", title: "Readiness", copy: "See the synthetic continuity score, close high-value gaps, and understand which controls are configured versus planned.", href: "/readiness", action: "Open readiness", metric: `${demoMetrics.readiness}% posture` },
  { eyebrow: "PRESERVE", title: "Creator vault", copy: "Explore creator-supplied originals, catalog records, provenance notes, and user-initiated archive imports.", href: "/vault/catalog", action: "Browse the vault", metric: "Private-by-design" },
  { eyebrow: "OBSERVE", title: "Watch desk", copy: "Inspect connection health, capability truth, alerts, and an activity ledger without implying unsupported provider access.", href: "/watch/connections", action: "Open watch desk", metric: "Capability-aware" },
  { eyebrow: "RESPOND", title: "Incident command", copy: "Walk through intake, policy-aligned lockdown, creator-supplied evidence, and recovery coordination.", href: "/incidents", action: "Enter incident desk", metric: "Case SH-014" },
  { eyebrow: "DELIVER", title: "Evidence exports", copy: "Preview delayed, cancellable export requests with clear retention and delivery boundaries.", href: "/exports", action: "Review exports", metric: "Safety delay" },
  { eyebrow: "COORDINATE", title: "Agency console", copy: "Manage delegated workspaces, scoped grants, and billing while creators remain the root owners.", href: "/agency", action: "View agency console", metric: "Creator-owned" },
];

const utilities = [
  ["Security settings", "/settings/security"],
  ["Delegate settings", "/settings/delegates"],
  ["Billing settings", "/settings/billing"],
  ["Capability registry", "/watch/capabilities"],
  ["Alert queue", "/watch/alerts"],
  ["Activity ledger", "/watch/activity"],
] as const;

export default function Home() {
  return <main className="hub">
    <section className="hubHero">
      <div>
        <p className="hubEyebrow">INTERACTIVE PRODUCT PREVIEW</p>
        <h1>Your creator business should survive the loss of any one account.</h1>
        <p className="hubLead">SafeHarbor is a production-shaped continuity workspace for creators and their trusted teams. This preview uses synthetic data, makes no provider connection, and never reads a file.</p>
        <div className="hubActions"><Link className="hubPrimary" href="/readiness">Start guided tour</Link><Link className="hubSecondary" href="/incidents/new">Simulate an incident</Link></div>
      </div>
      <aside className="hubPulse" aria-label="Synthetic workspace snapshot">
        <span className="hubTag">SYNTHETIC SNAPSHOT</span>
        <strong>{demoMetrics.readiness}%</strong>
        <p>Continuity posture</p>
        <dl><div><dt>Provider connections</dt><dd>0 live</dd></div><div><dt>Files transmitted</dt><dd>None</dd></div><div><dt>Workspace owner</dt><dd>Creator</dd></div></dl>
      </aside>
    </section>

    <section className="hubSection" aria-labelledby="workspaces-heading">
      <div className="hubSectionHead"><div><p className="hubEyebrow">ONE CONTINUITY SYSTEM</p><h2 id="workspaces-heading">Explore every workflow</h2></div><p>Each screen is a credential-free, non-operational preview. Planned capability is labeled as planned.</p></div>
      <div className="hubGrid">{areas.map((area, index) => <Link className="hubCard" href={area.href} key={area.title}><div className="hubCardTop"><span>{area.eyebrow}</span><b>0{index + 1}</b></div><h3>{area.title}</h3><p>{area.copy}</p><div className="hubCardFoot"><span>{area.metric}</span><strong>{area.action} →</strong></div></Link>)}</div>
    </section>

    <section className="hubFooter" aria-labelledby="guardrails-heading">
      <div><p className="hubEyebrow">TRUST BOUNDARY</p><h2 id="guardrails-heading">A continuity product, not a ban-evasion tool.</h2><p>SafeHarbor preserves creator-owned material and recovery context. It does not promise to clone social accounts, bypass platform enforcement, or establish copyright ownership.</p></div>
      <nav aria-label="Demo utilities">{utilities.map(([label, href]) => <Link href={href} key={href}>{label}<span aria-hidden="true">↗</span></Link>)}</nav>
    </section>
  </main>;
}
