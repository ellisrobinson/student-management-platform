import { ForbiddenException, Injectable } from "@nestjs/common";
import {
  permissionsForRoles,
  type PermissionKey,
  type RoleKey,
} from "@repo/permissions";

export interface ActorContext {
  organisationId: string;
  membershipId: string;
  roles: RoleKey[];
  explicitPermissions: PermissionKey[];
}

@Injectable()
export class AccessService {
  /**
   * Effective permissions = role defaults ∪ explicit membership grants.
   * Sensitive keys still require explicit grant in a full implementation.
   */
  effectivePermissions(actor: ActorContext): Set<PermissionKey> {
    const set = permissionsForRoles(actor.roles);
    for (const p of actor.explicitPermissions) set.add(p);
    return set;
  }

  assertPermission(actor: ActorContext, permission: PermissionKey): void {
    if (!this.effectivePermissions(actor).has(permission)) {
      throw new ForbiddenException(`Missing permission: ${permission}`);
    }
  }

  assertSameOrganisation(actorOrgId: string, resourceOrgId: string): void {
    if (actorOrgId !== resourceOrgId) {
      throw new ForbiddenException("Cross-organisation access denied");
    }
  }
}
