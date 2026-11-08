# Architecture decisions

## ADR-001 — Cloud-only source workflow

Private GitHub repository is the source of truth. GitHub Actions performs install, tests, policy/claims checks, and builds. Vercel imports the repository. No local checkout is required.

## ADR-002 — Application and orchestration

Next.js App Router and TypeScript for product surfaces. Neon Postgres is planned with forced row-level security and a non-owner application role. Inngest is selected for durable delays and cancel-on-event; a timer never grants permission, and policy is evaluated again at execution.

## ADR-003 — Upload and parser path

Browsers upload directly with presigned multipart requests. Vercel never proxies multi-gigabyte media. A broker reads the object and streams it into a parser container with no network. The parser cannot fetch storage itself. The production egress canary attempts a controlled external call and must fail.

## ADR-004 — Object storage and BYOS

Managed storage uses an S3-compatible adapter selected after lock/versioning verification. BYOS has two levels: verified storage uses scoped prefix access plus versioning/object lock; mutable storage is labeled observed-at-time only. Put-only credentials may create no-overwrite objects; verification credentials are read-only. No cross-tenant deduplication.

## ADR-005 — Cryptographic evidence

Server computes SHA-256; browser hashes are cross-checks only. Each object has its own data key. Tenant events form an append-only hash chain, daily roots are published to an externally witnessed transparency log, and two timestamp authorities anchor the log. Exported manifests verify offline. Timestamps describe observation, not authorship.

## ADR-006 — Provider credentials

Read-only scopes only at rest, held by an isolated token broker. Write permission, if ever reviewed and permitted, is requested just in time, used once, and revoked. Workers never receive raw tokens. OAuth connectors remain gated until production review status.

## ADR-007 — Demo isolation

The demo uses synthetic data, no provider SDK, no credentials, no outbound calls, noindex headers, and a restrictive content security policy. Capability and claims checks run in CI.
