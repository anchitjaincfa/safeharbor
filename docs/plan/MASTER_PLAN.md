# SafeHarbor master plan

## Product contract

SafeHarbor is creator business-continuity software: preserve creator-owned finished originals; import creator-initiated archives; catalog publications using permitted metadata; measure readiness; maintain last-known-good creator-supplied records; and guide policy-aware incident response.

It does not claim to back up platform audiovisual media, recover an account, prove ownership, act as a platform partner, or enable ban evasion.

## Ownership and information architecture

The workspace owner is always an 18+ natural-person creator. An agency can be payer and delegate but never owner or controller. Delegation is scoped, expiring, revocable, and creator approval is required for original bytes, business documents, destructive changes, provider writes, or bulk export.

Creator: Readiness; Vault (Originals, Catalog, Imports); Watch (Connections & capabilities, Alerts, Activity); Incidents (Lockdown, Runbooks, Evidence packs); Exports; Settings (Security & recovery, Delegates, Billing & storage).

Agency: Portfolio; scoped workspaces; Delegation; Billing. Public: Marketing; Pricing; Trust; Capability matrix; Verify; Legal.

## Capability truth

Registry states: available, planned_evidenced, gated_review, region_limited, prohibited, not_evaluated. Instagram starts not_evaluated. Demo flows may represent only available or planned_evidenced capabilities and show simulation labels. Prohibited/not-evaluated capabilities have no action flow.

YouTube/TikTok API media backup is prohibited. Creator-supplied originals and archives are durable. Provider observations use strict refresh/deletion TTLs and cannot become durable evidence.

## Security and evidence invariants

Provider identities are never SafeHarbor login factors. Owners use passkeys, recovery codes, and an aged non-agency recovery delegate. Alerts require an independent identity channel. Lockdown moves only toward safety. Bulk exports and recovery changes use delays, notifications, and execution-time policy checks. Provider passwords, 2FA codes, write-scoped tokens at rest, scraping, government IDs, face embeddings, and same-provider publishing after termination are excluded.

A timestamp can attest that bytes were observed by time T; it does not prove authorship or ownership. Durable last-known-good data comes from creator-supplied sources. Evidence exports omit original bytes, are recipient-bound, and include lineage and retention labels.

## Phases

P0: requirements, capability registry, claims rules, threat model, legal checklist, ADRs, contracts, UX maps, pricing, acceptance tests.

P1: credential-free web/demo UI with synthetic data; readiness, vault/catalog/import, watch, incidents, exports, agency/delegation, audit, billing/storage, settings, trust/legal, admin shell.

Gated data plane: Neon RLS; direct object-storage multipart; broker plus no-network parser; KMS/per-object keys; transparency log/timestamps; alerts; public API-key monitoring; verified OAuth last.

## Merge/review gate

GitHub Free cannot enforce checks on a private repo. After M0 all work uses branches and PRs. Merge only when the PR head SHA has green CI and Claude milestone review. Record run URL and review disposition in the PR. Direct pushes to main are prohibited except emergency CI repair with an immediate audit note.

M0 foundation; M1 contracts serial/frozen; M2/M3 non-overlapping parallel branches; M4 serial integration; M5 security, claims, mobile and accessibility review. Real provider/data-plane gates remain serial.

## Acceptance

Type, unit, contract, integration, end-to-end, accessibility, claims/capability, tenant-isolation, retention, secret, dependency, migration, and build gates pass. Every guard has a planted tripwire. Mobile incident flow works at 375 px. No launch claim exceeds the registry.
