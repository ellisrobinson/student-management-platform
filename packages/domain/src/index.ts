export const ORGANISATION_STATUSES = ["active", "suspended"] as const;
export type OrganisationStatus = (typeof ORGANISATION_STATUSES)[number];

export const LOCATION_STATUSES = ["active", "archived"] as const;
export type LocationStatus = (typeof LOCATION_STATUSES)[number];

export const ROOM_STATUSES = ["active", "archived"] as const;
export type RoomStatus = (typeof ROOM_STATUSES)[number];

export const MEMBERSHIP_STATUSES = ["active", "suspended", "removed"] as const;
export type MembershipStatus = (typeof MEMBERSHIP_STATUSES)[number];

export const INVITATION_STATUSES = ["pending", "accepted", "revoked", "expired"] as const;
export type InvitationStatus = (typeof INVITATION_STATUSES)[number];

export const PERSON_STATUSES = ["active", "archived"] as const;
export type PersonStatus = (typeof PERSON_STATUSES)[number];

export const PERSON_CONTACT_KINDS = ["email", "mobile", "phone"] as const;
export type PersonContactKind = (typeof PERSON_CONTACT_KINDS)[number];

export const STUDENT_PROFILE_STATUSES = ["active", "archived"] as const;
export type StudentProfileStatus = (typeof STUDENT_PROFILE_STATUSES)[number];

export const HOUSEHOLD_STATUSES = ["active", "archived"] as const;
export type HouseholdStatus = (typeof HOUSEHOLD_STATUSES)[number];

export const HOUSEHOLD_MEMBERSHIP_STATUSES = ["active", "archived"] as const;
export type HouseholdMembershipStatus = (typeof HOUSEHOLD_MEMBERSHIP_STATUSES)[number];

export const STUDENT_ADULT_RELATIONSHIP_NATURES = [
  "parent",
  "guardian",
  "step-parent",
  "grandparent",
  "foster-carer",
  "kinship-carer",
  "other-authorised-adult",
] as const;
export type StudentAdultRelationshipNature =
  (typeof STUDENT_ADULT_RELATIONSHIP_NATURES)[number];

export const STUDENT_ADULT_RELATIONSHIP_STATUSES = [
  "active",
  "ended",
  "revoked",
] as const;
export type StudentAdultRelationshipStatus =
  (typeof STUDENT_ADULT_RELATIONSHIP_STATUSES)[number];

export const STUDENT_ADULT_RELATIONSHIP_VERIFICATION_STATUSES = [
  "unverified",
  "verified",
  "rejected",
] as const;
export type StudentAdultRelationshipVerificationStatus =
  (typeof STUDENT_ADULT_RELATIONSHIP_VERIFICATION_STATUSES)[number];

export const STUDENT_ADULT_RELATIONSHIP_VERIFICATION_METHODS = [
  "staff-attestation",
  "document-check",
  "existing-record",
] as const;
export type StudentAdultRelationshipVerificationMethod =
  (typeof STUDENT_ADULT_RELATIONSHIP_VERIFICATION_METHODS)[number];

export const RELATIONSHIP_PERMISSION_GRANT_STATUSES = [
  "active",
  "revoked",
  "superseded",
] as const;
export type RelationshipPermissionGrantStatus =
  (typeof RELATIONSHIP_PERMISSION_GRANT_STATUSES)[number];

export const RELATIONSHIP_CHANGE_REQUEST_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "cancelled",
] as const;
export type RelationshipChangeRequestStatus =
  (typeof RELATIONSHIP_CHANGE_REQUEST_STATUSES)[number];

export const RELATIONSHIP_CHANGE_REQUEST_PERMISSION_ACTIONS = [
  "grant",
  "revoke",
] as const;
export type RelationshipChangeRequestPermissionAction =
  (typeof RELATIONSHIP_CHANGE_REQUEST_PERMISSION_ACTIONS)[number];

export const RELATIONSHIP_RESTRICTION_STATUSES = [
  "active",
  "lifted",
] as const;
export type RelationshipRestrictionStatus =
  (typeof RELATIONSHIP_RESTRICTION_STATUSES)[number];

export const TERM_STATUSES = ["draft", "published", "archived"] as const;
export type TermStatus = (typeof TERM_STATUSES)[number];

export const CLOSURE_STATUSES = ["scheduled", "cancelled"] as const;
export type ClosureStatus = (typeof CLOSURE_STATUSES)[number];

export const ACTIVITY_SERIES_STATUSES = [
  "draft",
  "open",
  "closed",
  "archived",
] as const;
export type ActivitySeriesStatus = (typeof ACTIVITY_SERIES_STATUSES)[number];

export const ACTIVITY_SERIES_WEEKDAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;
export type ActivitySeriesWeekday = (typeof ACTIVITY_SERIES_WEEKDAYS)[number];

export const SESSION_STATUSES = [
  "scheduled",
  "cancelled",
  "completed",
] as const;
export type SessionStatus = (typeof SESSION_STATUSES)[number];

export const SESSION_CANCELLATION_SOURCES = [
  "provider",
  "instructor",
  "system",
] as const;
export type SessionCancellationSource =
  (typeof SESSION_CANCELLATION_SOURCES)[number];

export const SESSION_GENERATION_SOURCES = [
  "series-template",
  "manual",
] as const;
export type SessionGenerationSource =
  (typeof SESSION_GENERATION_SOURCES)[number];

export const ENROLMENT_STATUSES = [
  "active",
  "paused",
  "withdrawn",
  "completed",
] as const;
export type EnrolmentStatus = (typeof ENROLMENT_STATUSES)[number];

export const TRIAL_STATUSES = [
  "booked",
  "attended",
  "no-show",
  "cancelled",
  "converted",
] as const;
export type TrialStatus = (typeof TRIAL_STATUSES)[number];

export const WAITING_LIST_ENTRY_STATUSES = [
  "waiting",
  "offered",
  "accepted",
  "declined",
  "removed",
] as const;
export type WaitingListEntryStatus =
  (typeof WAITING_LIST_ENTRY_STATUSES)[number];
