import { Controller, Get, Headers, Req } from "@nestjs/common";
import { AccessService, type ActorContext } from "../access/access.service.js";
import { TrialsService } from "./trials.service.js";

@Controller("trials")
export class TrialsController {
  constructor(
    private readonly service: TrialsService,
    private readonly access: AccessService,
  ) {}

  @Get()
  async list(
    @Headers("x-organisation-id") organisationId: string,
    @Req() req: { actor?: ActorContext },
  ) {
    if (req.actor) {
      this.access.assertPermission(req.actor, "trials.read");
      this.access.assertSameOrganisation(req.actor.organisationId, organisationId);
    }
    return this.service.list(organisationId);
  }
}
