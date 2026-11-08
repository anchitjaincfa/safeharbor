import type { Workspace } from "./domain.ts";
export const demoWorkspace:Workspace={id:"ws_demo" as Workspace["id"],creatorOwnerId:"principal_creator" as Workspace["creatorOwnerId"],controllerId:"principal_creator" as Workspace["controllerId"],payerId:"principal_agency" as Workspace["payerId"],billingState:"active",securityState:"normal"};
export const demoReadiness=[{id:"independent-alert",label:"Independent alert channel",state:"complete"},{id:"originals",label:"Finished originals cataloged",state:"partial"},{id:"delegate",label:"Recovery delegate enrolled",state:"complete"},{id:"archive",label:"Latest creator archive imported",state:"due"}] as const;
export const demoMetrics={readiness:72,works:184,sourceCoverage:68,alertsOpen:2,incidentsOpen:1} as const;
