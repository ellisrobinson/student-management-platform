import { Injectable } from "@nestjs/common";

export const AUDIT_ACTIONS = [
  "person.created",
  "person.updated",
  "relationship.verified",
  "relationship.permission.granted",
  "relationship.permission.revoked",
  "enrolment.created",
  "enrolment.withdrawn",
  "membership.invited",
  "membership.role.changed",
] as const;

export type AuditAction = (typeof AUDIT_ACTIONS)[number];

/**
 * Append-only audit writer. Demo: in-memory; production: insert into audit_events
 * with DB privileges that deny UPDATE/DELETE.
 */
@Injectable()
export class AuditService {
  private readonly events: Array<{
    action: AuditAction;
    organisationId: string;
    entityType: string;
    entityId?: string;
    at: Date;
  }> = [];

  async record(input: {
    action: AuditAction;
    organisationId: string;
    entityType: string;
    entityId?: string;
    payload?: Record<string, unknown>;
  }): Promise<void> {
    this.events.push({
      action: input.action,
      organisationId: input.organisationId,
      entityType: input.entityType,
      entityId: input.entityId,
      at: new Date(),
    });
  }
}
