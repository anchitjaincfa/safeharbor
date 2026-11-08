# Contracts v1 freeze

M1 freezes the values imported by every vertical: creator ownership; delegation roles/scopes; capability states; retention classes and taint; incident hypotheses; lockdown/export/billing decisions; evidence semantics; claims restrictions; and synthetic seed identifiers.

After merge, vertical agents may not edit `packages/contracts`. Requested changes go through an integration change note and serial review.

Every policy decision is deny-by-default where state is missing. Capabilities may become actionable only from `available` or `planned_evidenced`; prohibited, gated, region-limited, and not-evaluated states never expose a US-alpha action.

Dependency graph is locked in GitHub Actions and validated from the PR head.
