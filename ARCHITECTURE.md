# Architecture notes

## Tenancy

Every operational table carries `organisation_id`. Child tables use **composite foreign keys** `(organisation_id, parent_id)` so a row in org A cannot reference a parent in org B.

API requests require an organisation scope (`X-Organisation-Id`). Guards resolve the authenticated principal, then membership + roles + explicit permissions for that organisation.

## Authority model

| Channel | Mechanism |
| ------- | --------- |
| Staff | Membership → roles → default permissions ∪ explicit grants |
| Family | Adult–learner relationship → family permission grants |
| Sensitive | Explicit grant required (safeguarding, bulk export, payouts, …) |

Staff roles never imply family relationship permissions, and vice versa.

## Audit

`audit_events` is append-oriented. Prefer database privileges that allow `INSERT`/`SELECT` only.

## Accessibility

Web shell targets WCAG 2.2 AA orientation: skip link, landmarks, language attribute, readable contrast, and `prefers-reduced-motion` respect.
