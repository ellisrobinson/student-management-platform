-- Audit events are append-oriented. Application code must INSERT only.
-- Recommend DB role privileges: GRANT INSERT, SELECT; REVOKE UPDATE, DELETE.
CREATE TABLE audit_events (
  id uuid PRIMARY KEY,
  organisation_id uuid NOT NULL,
  actor_membership_id uuid,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  payload jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX audit_events_org_created_idx
  ON audit_events (organisation_id, created_at);
