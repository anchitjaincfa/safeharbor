export type RetentionClass = "creator_supplied" | "system_event" | "provider_api" | "derived";
export type RetentionBasis = "contract" | "consent" | "provider_terms_ttl" | "abuse_prevention" | "legal_hold";
export interface RetentionLabel { class:RetentionClass; basis:RetentionBasis; refreshBy?:string; deleteBy?:string; sources?:RetentionClass[]; }
const strictness:Record<RetentionClass,number>={creator_supplied:0,system_event:1,derived:2,provider_api:3};
export function strictestRetention(classes:RetentionClass[]):RetentionClass { if(!classes.length) throw new Error("retention sources required"); return classes.reduce((a,b)=>strictness[b]>strictness[a]?b:a); }
export function derivedRetention(sources:RetentionLabel[]):RetentionLabel { const cls=strictestRetention(sources.map(s=>s.class)); const deadlines=sources.flatMap(s=>[s.deleteBy,s.refreshBy]).filter((v):v is string=>Boolean(v)).sort(); return {class:"derived",basis:cls==="provider_api"?"provider_terms_ttl":"contract",deleteBy:deadlines[0],sources:sources.map(s=>s.class)}; }
export function evidenceEligible(label:RetentionLabel, now:string):boolean { if(label.class==="provider_api"&&(!label.refreshBy||label.refreshBy<now))return false; if(label.deleteBy&&label.deleteBy<now)return false; return true; }
