export type Brand<T,N extends string>=T&{readonly __brand:N};
export type WorkspaceId=Brand<string,"WorkspaceId">;export type PrincipalId=Brand<string,"PrincipalId">;export type IsoUtcString=Brand<string,"IsoUtcString">;export type IsoDateString=Brand<string,"IsoDateString">;
export function instant(value:string):number|undefined{if(!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z)?$/.test(value))return undefined;const n=Date.parse(value.length===10?value+"T00:00:00.000Z":value);return Number.isFinite(n)?n:undefined}
export type Provider="youtube"|"tiktok"|"instagram";export type Region="US"|"EEA"|"UK"|"GLOBAL";export type WorkspaceRole="creator_owner"|"agency_delegate"|"recovery_delegate"|"member";
export type DelegationScope="readiness"|"metadata"|"alerts"|"original_bytes"|"business_documents"|"export"|"publish"|"recovery_change"|"delete";
export interface DelegationGrant{id:string;workspaceId:WorkspaceId;grantorId:PrincipalId;granteeId:PrincipalId;role:Exclude<WorkspaceRole,"creator_owner">;scopes:DelegationScope[];createdAt:string;activatesAt:string;expiresAt:string;revokedAt?:string}
export interface Workspace{id:WorkspaceId;creatorOwnerId:PrincipalId;payerId?:PrincipalId;controllerId:PrincipalId;billingState:BillingState;securityState:SecurityState}
export type SecurityState="normal"|"lockdown";export type BillingState="active"|"grace"|"lapsed_read_export"|"cold"|"deletion_scheduled";
export type IncidentClass="suspected_compromise"|"confirmed_compromise"|"wrongful_enforcement"|"legitimate_termination"|"voluntary_migration"|"unknown";
export interface IncidentClassification{incidentId:string;value:IncidentClass;confidence:"low"|"medium"|"high";evidenceRefs:string[];classifiedAt:string;classifiedBy:PrincipalId;previous?:IncidentClass;providerReinstatedAt?:string}
