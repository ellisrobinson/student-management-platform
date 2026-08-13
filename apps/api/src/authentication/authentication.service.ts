import { Injectable, UnauthorizedException } from "@nestjs/common";

export interface AuthenticatedPrincipal {
  identityIssuer: string;
  identitySubject: string;
  userAccountId: string;
}

/**
 * Resolves an external identity (OIDC/JWT) to a local user_accounts row.
 * Demo stub — wire issuer validation + JWKS in a full deployment.
 */
@Injectable()
export class AuthenticationService {
  async resolvePrincipal(
    authorizationHeader?: string,
  ): Promise<AuthenticatedPrincipal> {
    if (!authorizationHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedException("Missing bearer token");
    }
    // Portfolio stub: treat token payload as already verified by gateway.
    return {
      identityIssuer: process.env.AUTH_ISSUER ?? "https://auth.example.com/",
      identitySubject: "demo-subject",
      userAccountId: "00000000-0000-4000-8000-000000000001",
    };
  }
}
