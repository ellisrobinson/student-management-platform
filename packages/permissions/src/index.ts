export const ROLE_KEYS = [
  "organisation-owner",
  "administrator",
  "finance-administrator",
  "instructor",
  "cover-instructor",
  "safeguarding-lead",
  "safeguarding-deputy",
  "bookkeeper",
  "event-coordinator",
] as const;

export type RoleKey = (typeof ROLE_KEYS)[number];

export const PERMISSION_KEYS = [
  "organisation.read",
  "locations.read",
  "locations.manage",
  "memberships.read",
  "memberships.invite",
  "memberships.manage",
  "roles.manage",
  "audit.read",
  "people.read",
  "people.manage",
  "relationships.manage",
  "provider-calendar.read",
  "provider-calendar.manage",
  "activities.read",
  "activities.manage",
  "enrolments.read",
  "enrolments.manage",
  "trials.read",
  "trials.manage",
  "waiting-lists.read",
  "waiting-lists.manage",
  "permissions.manage-sensitive",
  "relationships.restrictions.manage",
  "safeguarding.records.access",
  "payments.payouts.manage",
  "data.bulk-export",
  "support.access.approve",
] as const;

export type PermissionKey = (typeof PERMISSION_KEYS)[number];

export const SENSITIVE_PERMISSION_KEYS = [
  "permissions.manage-sensitive",
  "relationships.restrictions.manage",
  "safeguarding.records.access",
  "payments.payouts.manage",
  "data.bulk-export",
  "support.access.approve",
] as const satisfies readonly PermissionKey[];

export type SensitivePermissionKey = (typeof SENSITIVE_PERMISSION_KEYS)[number];

/** Family-side authority on adult–learner relationship grants only — not staff roles. */
export const FAMILY_RELATIONSHIP_PERMISSION_KEYS = [
  "family.operational.receive",
  "family.attendance.view",
  "family.learning.view",
  "family.charges.view-pay",
  "family.payment-mandate.manage",
  "family.learner-access.manage",
  "family.child-details.update",
  "family.collectors.nominate",
  "family.collection.authorise",
  "family.emergency.receive",
] as const;

export type FamilyRelationshipPermissionKey =
  (typeof FAMILY_RELATIONSHIP_PERMISSION_KEYS)[number];

export interface RoleDefinition {
  key: RoleKey;
  label: string;
  defaultPermissions: readonly PermissionKey[];
}

export const ROLE_DEFINITIONS: readonly RoleDefinition[] = [
  {
    key: "organisation-owner",
    label: "Organisation owner",
    defaultPermissions: PERMISSION_KEYS,
  },
  {
    key: "administrator",
    label: "Administrator",
    defaultPermissions: [
      "organisation.read",
      "locations.read",
      "locations.manage",
      "memberships.read",
      "memberships.invite",
      "memberships.manage",
      "people.read",
      "people.manage",
      "relationships.manage",
      "provider-calendar.read",
      "provider-calendar.manage",
      "activities.read",
      "activities.manage",
      "enrolments.read",
      "enrolments.manage",
      "trials.read",
      "trials.manage",
      "waiting-lists.read",
      "waiting-lists.manage",
      "audit.read",
    ],
  },
  {
    key: "instructor",
    label: "Instructor",
    defaultPermissions: [
      "organisation.read",
      "locations.read",
      "people.read",
      "activities.read",
      "enrolments.read",
      "provider-calendar.read",
    ],
  },
  {
    key: "safeguarding-lead",
    label: "Safeguarding lead",
    defaultPermissions: [
      "organisation.read",
      "people.read",
      "relationships.manage",
      "relationships.restrictions.manage",
      "safeguarding.records.access",
      "audit.read",
    ],
  },
] as const;

export function permissionsForRoles(roles: readonly RoleKey[]): Set<PermissionKey> {
  const set = new Set<PermissionKey>();
  for (const role of roles) {
    const def = ROLE_DEFINITIONS.find((r) => r.key === role);
    if (def) for (const p of def.defaultPermissions) set.add(p);
  }
  return set;
}
