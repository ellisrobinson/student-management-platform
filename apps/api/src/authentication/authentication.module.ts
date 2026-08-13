import { Global, Module } from "@nestjs/common";
import { AuthenticationService } from "./authentication.service.js";

@Global()
@Module({
  providers: [AuthenticationService],
  exports: [AuthenticationService],
})
export class AuthenticationModule {}
