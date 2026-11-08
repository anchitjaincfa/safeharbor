import { tokens } from "@safeharbor/ui/tokens";
import { demoMetrics } from "@safeharbor/contracts";
export default function Home(){return <main style={{"--harbor":tokens.colors.harbor} as React.CSSProperties}><p className="eyebrow">INTERACTIVE PRODUCT PREVIEW</p><h1>See your {demoMetrics.readiness}% continuity posture before a crisis.</h1><p>Explore synthetic readiness, vault, watch, incident, and agency workflows. No file input sends data and no social provider is contacted.</p></main>}
