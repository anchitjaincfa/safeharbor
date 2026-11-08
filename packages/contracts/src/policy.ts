import type { BillingState,DelegationGrant,DelegationScope,IncidentClass,SecurityState,WorkspaceRole } from "./domain.ts";
export type DeviceTrust="aged_enrolled"|"new_or_changed";export type Decision="allow"|"delay"|"deny"|"view_only";
export interface AccessContext { role:WorkspaceRole; scope:DelegationScope; security:SecurityState; billing:BillingState; device:DeviceTrust; grant?:DelegationGrant; now:string; creatorApproved:boolean; }
const sensitive=new Set<DelegationScope>(["original_bytes","business_documents","export","publish","recovery_change","delete"]);
export function accessDecision(c:AccessContext):Decision {
 if(c.role==="recovery_delegate")return c.security==="lockdown"?"view_only":"deny";
 if(c.role==="agency_delegate"&&(c.security==="lockdown"||c.billing!=="active"))return "deny";
 if(c.grant&&(c.grant.revokedAt||c.grant.activatesAt>c.now||c.grant.expiresAt<c.now||!c.grant.scopes.includes(c.scope)))return "deny";
 if(c.role!=="creator_owner"&&sensitive.has(c.scope)&&!c.creatorApproved)return "deny";
 if(c.role==="creator_owner"&&c.device==="new_or_changed"&&sensitive.has(c.scope))return "delay";
 if(c.billing==="lapsed_read_export"&&c.role==="creator_owner")return c.scope==="export"||c.scope==="metadata"?"allow":"deny";
 if(c.billing==="cold"||c.billing==="deletion_scheduled")return "deny";
 return "allow";
}
export function mayPublishToProviderAfterIncident(incident:IncidentClass,targetSameProvider:boolean){if(targetSameProvider&&incident==="legitimate_termination")return false;return incident==="voluntary_migration"||incident==="confirmed_compromise"||incident==="wrongful_enforcement"}
export function billingTransition(current:BillingState,daysPastDue:number):BillingState {if(daysPastDue<=0)return"active";if(daysPastDue<=7)return"grace";if(daysPastDue<=90)return"lapsed_read_export";if(daysPastDue<=120)return"cold";return"deletion_scheduled"}
export function lockdownTransition(current:SecurityState,action:"lock"|"unlock",stepUp:boolean,delegateApproved:boolean):SecurityState {if(action==="lock")return"lockdown";if(current==="lockdown"&&stepUp&&delegateApproved)return"normal";return current}
