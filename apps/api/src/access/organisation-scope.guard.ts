import {
  CanActivate,
  ExecutionContext,
  Injectable,
  BadRequestException,
} from "@nestjs/common";

/**
 * Requires X-Organisation-Id (or route param) so every request is tenant-scoped.
 */
@Injectable()
export class OrganisationScopeGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
      params: Record<string, string | undefined>;
      organisationId?: string;
    }>();
    const orgId =
      req.headers["x-organisation-id"] ?? req.params.organisationId;
    if (!orgId) {
      throw new BadRequestException("Organisation scope required");
    }
    req.organisationId = orgId;
    return true;
  }
}
