import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from "@nestjs/common";
import { AuthenticationService } from "./authentication.service.js";

@Injectable()
export class AuthenticationGuard implements CanActivate {
  constructor(private readonly auth: AuthenticationService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
      principal?: unknown;
    }>();
    req.principal = await this.auth.resolvePrincipal(req.headers.authorization);
    return true;
  }
}
