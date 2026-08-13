/**
 * Relational PostgreSQL domain model (Drizzle).
 * Demonstrates organisation isolation via composite FKs and status checks.
 * Condensed for portfolio review — mirrors the shape of a full production schema.
 */
import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  date,
  foreignKey,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import type {
  ActivitySeriesStatus,
  ActivitySeriesWeekday,
  ClosureStatus,
  EnrolmentStatus,
  HouseholdMembershipStatus,
  HouseholdStatus,
  InvitationStatus,
  LocationStatus,
  MembershipStatus,
  OrganisationStatus,
  PersonContactKind,
  PersonStatus,
  RelationshipChangeRequestStatus,
  RelationshipPermissionGrantStatus,
  RoomStatus,
  SessionStatus,
  StudentAdultRelationshipNature,
  StudentAdultRelationshipStatus,
  StudentAdultRelationshipVerificationStatus,
  StudentProfileStatus,
  TermStatus,
  TrialStatus,
  WaitingListEntryStatus,
} from "@repo/domain";
import type {
  FamilyRelationshipPermissionKey,
  PermissionKey,
  RoleKey,
} from "@repo/permissions";

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" })
    .notNull()
    .defaultNow(),
};

export const userAccounts = pgTable(
  "user_accounts",
  {
    id: uuid("id").primaryKey(),
    identityIssuer: text("identity_issuer").notNull(),
    identitySubject: text("identity_subject").notNull(),
    email: text("email"),
    emailVerified: boolean("email_verified").notNull().default(false),
    displayName: text("display_name"),
    ...timestamps,
  },
  (t) => [
    uniqueIndex("user_accounts_identity_unique").on(
      t.identityIssuer,
      t.identitySubject,
    ),
  ],
);

export const organisations = pgTable(
  "organisations",
  {
    id: uuid("id").primaryKey(),
    name: text("name").notNull(),
    status: text("status").$type<OrganisationStatus>().notNull().default("active"),
    ...timestamps,
  },
  (t) => [
    check("organisations_name_not_blank", sql`length(trim(${t.name})) > 0`),
    check(
      "organisations_status_valid",
      sql`${t.status} in ('active', 'suspended')`,
    ),
  ],
);

export const memberships = pgTable(
  "memberships",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "restrict" }),
    userAccountId: uuid("user_account_id")
      .notNull()
      .references(() => userAccounts.id, { onDelete: "restrict" }),
    status: text("status").$type<MembershipStatus>().notNull().default("active"),
    ...timestamps,
  },
  (t) => [
    unique("memberships_organisation_user_unique").on(
      t.organisationId,
      t.userAccountId,
    ),
    unique("memberships_organisation_id_id_unique").on(t.organisationId, t.id),
    index("memberships_user_status_idx").on(t.userAccountId, t.status),
  ],
);

export const membershipRoles = pgTable(
  "membership_roles",
  {
    organisationId: uuid("organisation_id").notNull(),
    membershipId: uuid("membership_id").notNull(),
    roleKey: text("role_key").$type<RoleKey>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    primaryKey({
      columns: [t.organisationId, t.membershipId, t.roleKey],
    }),
    foreignKey({
      columns: [t.organisationId, t.membershipId],
      foreignColumns: [memberships.organisationId, memberships.id],
    }).onDelete("cascade"),
  ],
);

export const membershipPermissions = pgTable(
  "membership_permissions",
  {
    organisationId: uuid("organisation_id").notNull(),
    membershipId: uuid("membership_id").notNull(),
    permissionKey: text("permission_key").$type<PermissionKey>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    primaryKey({
      columns: [t.organisationId, t.membershipId, t.permissionKey],
    }),
    foreignKey({
      columns: [t.organisationId, t.membershipId],
      foreignColumns: [memberships.organisationId, memberships.id],
    }).onDelete("cascade"),
  ],
);

export const invitations = pgTable(
  "invitations",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "restrict" }),
    email: text("email").notNull(),
    status: text("status").$type<InvitationStatus>().notNull().default("pending"),
    invitedByMembershipId: uuid("invited_by_membership_id"),
    expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }),
    ...timestamps,
  },
  (t) => [
    index("invitations_org_status_idx").on(t.organisationId, t.status),
  ],
);

export const locations = pgTable(
  "locations",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "restrict" }),
    name: text("name").notNull(),
    status: text("status").$type<LocationStatus>().notNull().default("active"),
    ...timestamps,
  },
  (t) => [
    unique("locations_organisation_id_id_unique").on(t.organisationId, t.id),
    uniqueIndex("locations_active_name_unique")
      .on(t.organisationId, sql`lower(${t.name})`)
      .where(sql`${t.status} = 'active'`),
  ],
);

export const rooms = pgTable(
  "rooms",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "restrict" }),
    locationId: uuid("location_id").notNull(),
    name: text("name").notNull(),
    status: text("status").$type<RoomStatus>().notNull().default("active"),
    ...timestamps,
  },
  (t) => [
    unique("rooms_organisation_id_id_unique").on(t.organisationId, t.id),
    foreignKey({
      columns: [t.organisationId, t.locationId],
      foreignColumns: [locations.organisationId, locations.id],
    }).onDelete("restrict"),
  ],
);

export const persons = pgTable(
  "persons",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "restrict" }),
    legalName: text("legal_name").notNull(),
    preferredName: text("preferred_name"),
    dateOfBirth: date("date_of_birth"),
    status: text("status").$type<PersonStatus>().notNull().default("active"),
    ...timestamps,
  },
  (t) => [
    unique("persons_organisation_id_id_unique").on(t.organisationId, t.id),
    index("persons_org_status_idx").on(t.organisationId, t.status),
  ],
);

export const personContactPoints = pgTable(
  "person_contact_points",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    personId: uuid("person_id").notNull(),
    kind: text("kind").$type<PersonContactKind>().notNull(),
    value: text("value").notNull(),
    isPrimary: boolean("is_primary").notNull().default(false),
    ...timestamps,
  },
  (t) => [
    foreignKey({
      columns: [t.organisationId, t.personId],
      foreignColumns: [persons.organisationId, persons.id],
    }).onDelete("cascade"),
  ],
);

export const studentProfiles = pgTable(
  "student_profiles",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    personId: uuid("person_id").notNull(),
    status: text("status")
      .$type<StudentProfileStatus>()
      .notNull()
      .default("active"),
    ...timestamps,
  },
  (t) => [
    unique("student_profiles_org_person_unique").on(
      t.organisationId,
      t.personId,
    ),
    unique("student_profiles_organisation_id_id_unique").on(
      t.organisationId,
      t.id,
    ),
    foreignKey({
      columns: [t.organisationId, t.personId],
      foreignColumns: [persons.organisationId, persons.id],
    }).onDelete("restrict"),
  ],
);

export const households = pgTable(
  "households",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "restrict" }),
    label: text("label"),
    status: text("status").$type<HouseholdStatus>().notNull().default("active"),
    ...timestamps,
  },
  (t) => [
    unique("households_organisation_id_id_unique").on(t.organisationId, t.id),
  ],
);

export const householdMemberships = pgTable(
  "household_memberships",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    householdId: uuid("household_id").notNull(),
    personId: uuid("person_id").notNull(),
    status: text("status")
      .$type<HouseholdMembershipStatus>()
      .notNull()
      .default("active"),
    ...timestamps,
  },
  (t) => [
    unique("household_memberships_unique").on(
      t.organisationId,
      t.householdId,
      t.personId,
    ),
    foreignKey({
      columns: [t.organisationId, t.householdId],
      foreignColumns: [households.organisationId, households.id],
    }).onDelete("cascade"),
    foreignKey({
      columns: [t.organisationId, t.personId],
      foreignColumns: [persons.organisationId, persons.id],
    }).onDelete("restrict"),
  ],
);

export const studentAdultRelationships = pgTable(
  "student_adult_relationships",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    studentProfileId: uuid("student_profile_id").notNull(),
    adultPersonId: uuid("adult_person_id").notNull(),
    nature: text("nature").$type<StudentAdultRelationshipNature>().notNull(),
    status: text("status")
      .$type<StudentAdultRelationshipStatus>()
      .notNull()
      .default("active"),
    verificationStatus: text("verification_status")
      .$type<StudentAdultRelationshipVerificationStatus>()
      .notNull()
      .default("unverified"),
    ...timestamps,
  },
  (t) => [
    unique("student_adult_rel_org_id_unique").on(t.organisationId, t.id),
    uniqueIndex("student_adult_rel_pair_unique").on(
      t.organisationId,
      t.studentProfileId,
      t.adultPersonId,
    ),
    check(
      "student_adult_rel_not_self",
      sql`${t.studentProfileId} <> ${t.adultPersonId}`,
    ),
    foreignKey({
      columns: [t.organisationId, t.studentProfileId],
      foreignColumns: [studentProfiles.organisationId, studentProfiles.id],
    }).onDelete("restrict"),
    foreignKey({
      columns: [t.organisationId, t.adultPersonId],
      foreignColumns: [persons.organisationId, persons.id],
    }).onDelete("restrict"),
  ],
);

export const relationshipPermissionGrants = pgTable(
  "relationship_permission_grants",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    relationshipId: uuid("relationship_id").notNull(),
    permissionKey: text("permission_key")
      .$type<FamilyRelationshipPermissionKey>()
      .notNull(),
    status: text("status")
      .$type<RelationshipPermissionGrantStatus>()
      .notNull()
      .default("active"),
    ...timestamps,
  },
  (t) => [
    foreignKey({
      columns: [t.organisationId, t.relationshipId],
      foreignColumns: [
        studentAdultRelationships.organisationId,
        studentAdultRelationships.id,
      ],
    }).onDelete("cascade"),
  ],
);

export const relationshipChangeRequests = pgTable(
  "relationship_change_requests",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    relationshipId: uuid("relationship_id").notNull(),
    status: text("status")
      .$type<RelationshipChangeRequestStatus>()
      .notNull()
      .default("pending"),
    requestedByMembershipId: uuid("requested_by_membership_id"),
    rationale: text("rationale"),
    ...timestamps,
  },
  (t) => [
    index("rel_change_req_org_status_idx").on(t.organisationId, t.status),
  ],
);

export const terms = pgTable(
  "terms",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "restrict" }),
    name: text("name").notNull(),
    startsOn: date("starts_on").notNull(),
    endsOn: date("ends_on").notNull(),
    status: text("status").$type<TermStatus>().notNull().default("draft"),
    ...timestamps,
  },
  (t) => [
    unique("terms_organisation_id_id_unique").on(t.organisationId, t.id),
  ],
);

export const closures = pgTable(
  "closures",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    termId: uuid("term_id"),
    name: text("name").notNull(),
    startsOn: date("starts_on").notNull(),
    endsOn: date("ends_on").notNull(),
    status: text("status").$type<ClosureStatus>().notNull().default("scheduled"),
    ...timestamps,
  },
  (t) => [index("closures_org_dates_idx").on(t.organisationId, t.startsOn)],
);

export const activitySeries = pgTable(
  "activity_series",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id")
      .notNull()
      .references(() => organisations.id, { onDelete: "restrict" }),
    locationId: uuid("location_id").notNull(),
    roomId: uuid("room_id"),
    name: text("name").notNull(),
    weekday: text("weekday").$type<ActivitySeriesWeekday>().notNull(),
    startsAtLocal: text("starts_at_local").notNull(),
    durationMinutes: integer("duration_minutes").notNull(),
    capacity: integer("capacity"),
    status: text("status")
      .$type<ActivitySeriesStatus>()
      .notNull()
      .default("draft"),
    ...timestamps,
  },
  (t) => [
    unique("activity_series_organisation_id_id_unique").on(
      t.organisationId,
      t.id,
    ),
    foreignKey({
      columns: [t.organisationId, t.locationId],
      foreignColumns: [locations.organisationId, locations.id],
    }).onDelete("restrict"),
  ],
);

export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    activitySeriesId: uuid("activity_series_id").notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true, mode: "date" }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true, mode: "date" }).notNull(),
    status: text("status").$type<SessionStatus>().notNull().default("scheduled"),
    ...timestamps,
  },
  (t) => [
    foreignKey({
      columns: [t.organisationId, t.activitySeriesId],
      foreignColumns: [activitySeries.organisationId, activitySeries.id],
    }).onDelete("cascade"),
    index("sessions_org_starts_idx").on(t.organisationId, t.startsAt),
  ],
);

export const enrolments = pgTable(
  "enrolments",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    activitySeriesId: uuid("activity_series_id").notNull(),
    studentProfileId: uuid("student_profile_id").notNull(),
    status: text("status").$type<EnrolmentStatus>().notNull().default("active"),
    ...timestamps,
  },
  (t) => [
    unique("enrolments_series_student_unique").on(
      t.organisationId,
      t.activitySeriesId,
      t.studentProfileId,
    ),
    foreignKey({
      columns: [t.organisationId, t.activitySeriesId],
      foreignColumns: [activitySeries.organisationId, activitySeries.id],
    }).onDelete("restrict"),
    foreignKey({
      columns: [t.organisationId, t.studentProfileId],
      foreignColumns: [studentProfiles.organisationId, studentProfiles.id],
    }).onDelete("restrict"),
  ],
);

export const trials = pgTable(
  "trials",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    activitySeriesId: uuid("activity_series_id").notNull(),
    studentProfileId: uuid("student_profile_id").notNull(),
    sessionId: uuid("session_id"),
    status: text("status").$type<TrialStatus>().notNull().default("booked"),
    ...timestamps,
  },
  (t) => [index("trials_org_status_idx").on(t.organisationId, t.status)],
);

export const waitingListEntries = pgTable(
  "waiting_list_entries",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    activitySeriesId: uuid("activity_series_id").notNull(),
    studentProfileId: uuid("student_profile_id").notNull(),
    position: integer("position").notNull(),
    status: text("status")
      .$type<WaitingListEntryStatus>()
      .notNull()
      .default("waiting"),
    ...timestamps,
  },
  (t) => [
    unique("waiting_list_series_student_unique").on(
      t.organisationId,
      t.activitySeriesId,
      t.studentProfileId,
    ),
  ],
);

export const auditEvents = pgTable(
  "audit_events",
  {
    id: uuid("id").primaryKey(),
    organisationId: uuid("organisation_id").notNull(),
    actorMembershipId: uuid("actor_membership_id"),
    action: text("action").notNull(),
    entityType: text("entity_type").notNull(),
    entityId: uuid("entity_id"),
    payload: jsonb("payload").$type<Record<string, unknown>>(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index("audit_events_org_created_idx").on(t.organisationId, t.createdAt),
    // Append-oriented: no updated_at; application layer must not update/delete.
  ],
);

export const schema = {
  userAccounts,
  organisations,
  memberships,
  membershipRoles,
  membershipPermissions,
  invitations,
  locations,
  rooms,
  persons,
  personContactPoints,
  studentProfiles,
  households,
  householdMemberships,
  studentAdultRelationships,
  relationshipPermissionGrants,
  relationshipChangeRequests,
  terms,
  closures,
  activitySeries,
  sessions,
  enrolments,
  trials,
  waitingListEntries,
  auditEvents,
};
