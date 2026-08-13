# Student Management Platform for Leisure Providers

Portfolio demonstration of a **multi-tenant student management system** for leisure and activity providers (sports clubs, activity centres, arts programmes, and similar organisations).

> This repository is an abstracted, employer-facing demonstration derived from a production-oriented independent project. Domain language is generalised away from any specific vertical. It is not a live product deployment.

## Stack

| Layer | Technology |
| ----- | ---------- |
| Web | TypeScript, Next.js |
| API | TypeScript, NestJS |
| Data | PostgreSQL, Drizzle ORM |
| Mobile | Expo (React Native) boundary |
| Background work | Node worker process |
| Monorepo | pnpm workspaces + Turborepo |

## What this demonstrates

- **Multi-tenant organisation isolation** — every operational row is scoped by `organisation_id`, with composite foreign keys that prevent cross-tenant references.
- **Authentication & access control** — identity-linked user accounts, organisation memberships, role keys, and explicit permission grants (including sensitive permissions).
- **Household & learner relationships** — people, student profiles, households, and adult–learner relationship grants with verification and change-request flows.
- **Programme operations** — locations/rooms, provider calendar (terms/closures), activity series & sessions, enrolments, trials, and waiting lists.
- **Audit considerations** — append-oriented audit event model for sensitive operational actions.
- **Shared domain packages** — framework-independent status enums, permission catalogues, and typed boundaries across web, API, mobile, and worker.
- **Accessibility orientation** — WCAG 2.2 AA–minded UI structure in the web app shell (semantic landmarks, clear hierarchy, keyboard-friendly patterns).

## Monorepo layout

```
apps/
  web/       Next.js — provider admin & family-facing web surfaces
  api/       NestJS modular monolith + Drizzle schema & migrations
  mobile/    Expo boundary for installed experiences
  worker/    Background jobs against PostgreSQL
packages/
  domain/        Shared domain types & status catalogues
  permissions/   Role and permission primitives
  validation/    Shared validation contracts (boundary)
  api-client/    Typed REST client boundary
  brand/         Replaceable product naming metadata
  design-tokens/ Shared design tokens boundary
  ui-web/        Web component boundary
  ui-mobile/     Mobile component boundary
  testing/       Shared test utilities boundary
```

## Domain model (relational highlights)

Core tables (see `apps/api/src/database/schema.ts`):

- Identity: `user_accounts`, `organisations`, `memberships`, `membership_roles`, `membership_permissions`, `invitations`
- People: `persons`, `person_contact_points`, `student_profiles`, `households`, `household_memberships`
- Relationships: `student_adult_relationships`, permission grants, change requests, restrictions
- Operations: `locations`, `rooms`, `terms`, `closures`, `activity_series`, `sessions`, `enrolments`, `trials`, `waiting_list_entries`
- Governance: `audit_events`

## Local exploration

This demo ships **source and structure for review** without requiring a full install to understand the architecture. To run locally (optional):

```bash
corepack enable
pnpm install
# configure DATABASE_URL from .env.example
pnpm --filter @repo/api exec drizzle-kit migrate   # when wired
pnpm --filter @repo/web dev
pnpm --filter @repo/api dev
```

## Design notes for reviewers

1. **Tenant safety first** — organisation-scoped unique constraints and composite FKs are intentional, not incidental.
2. **Roles ≠ family authority** — staff membership roles are separate from family relationship permission grants on adult–learner links.
3. **Status as data** — lifecycle states are explicit enums constrained in the database where practical.
4. **Delivery process** (described, not checked in) — technical specifications, implementation rules, automated checks, and human review were used on the source project; AI assistant docs and business materials are omitted from this demo.

## Licence

Private portfolio demonstration. All rights reserved unless otherwise stated.
