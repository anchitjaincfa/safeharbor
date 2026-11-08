# Threat model

## Protected assets

Creator-supplied finished originals, imported archives, manifests, account identifiers, incident chronology, provider tokens when later enabled, independent alert destinations, delegation grants, business evidence, and audit history.

## Actors, controls, and acceptance tests

| Actor / failure | Threat | Required control | Test |
|---|---|---|---|
| Attacker controlling creator email | Resets SafeHarbor and suppresses alerts | Passkeys; no email-only reset; independent alert identity | Recovery matrix denies email-only path |
| SIM swap or stolen device | Changes recovery methods and exports | SMS alert-only; 72-hour recovery-change cooling period; bulk-export delay | New-device export returns delay |
| Compromised SafeHarbor worker | Exfiltrates originals or provider tokens | No write-scoped tokens at rest; isolated broker; per-object keys; parser has no network | Parser egress canary fails closed |
| Malicious agency insider | Exports creator assets or appoints delegate | Creator-owned workspace; metadata-only default; creator approval; recovery delegate cannot be agency delegate | Cross-role grant tests |
| Fraudulent claimant | Uses new connection to create misleading packet | Connection lineage and age; duplicate provider-account conflict freeze; recent connections labeled low weight | Dual-connect test freezes packet |
| Rogue support operator | Reads creator content | No routine byte access; creator-approved break glass; timed grant; tenant-visible audit | Support access emits notice and expires |
| Provider outage | Looks like mass revocation | Cross-tenant failure correlation and alert suppression | Outage fixture creates provider-degraded event |
| Malicious archive | Parser escape, archive bomb, active content | Direct upload; brokered input; no-network sandbox; entry/ratio/size limits; separate content domain | Egress, ZIP bomb, MIME mismatch fixtures |
| Recovery scammer | Requests codes through social DMs | In-app verified messages; published no-DM/no-code rule; DMARC reject | Copy/claims test |
| Billing failure | Deletes creator data | Payment state cannot delete before day 120; 90-day creator read/export; notices and takeover | Billing lifecycle property test |

## Trust boundaries

Browser to direct object storage; metadata API to database; broker to isolated parser; token broker to provider; alert service to independent channels; operations plane to break-glass tooling. The demo crosses none of these boundaries and contains no provider credentials.

## Permanent exclusions

No scraping, provider passwords, one-time codes, government ID storage, face embeddings, cross-tenant deduplication, or same-provider publishing after legitimate termination, or after wrongful enforcement until provider reinstatement.
