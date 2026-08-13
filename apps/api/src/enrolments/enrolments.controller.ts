import { Controller, Get, Headers, Req } from "@nestjs/common";
import { AccessService, type ActorContext } from "../access/access.service.js";
import { EnrolmentsService } from "./enrolments.service.js";

@Controller("enrolments")
export class EnrolmentsController {
  constructor(
    private readonly service: EnrolmentsService,
    private readonly access: AccessService,
  ) {}

  @Get()
  async list(
    @Headers("x-organisation-id") organisationId: string,
    @Req() req: { actor?: ActorContext },
  ) {
    if (req.actor) {
      this.access.assertPermission(req.actor, "enrolments.read");
      this.access.assertSameOrganisation(req.actor.organisationId, organisationId);
    }
    return this.service.list(organisationId);
  }
}
