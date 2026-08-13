import { Controller, Get, Headers, Req } from "@nestjs/common";
import { AccessService, type ActorContext } from "../access/access.service.js";
import { WaitingListsService } from "./waiting-lists.service.js";

@Controller("waiting-lists")
export class WaitingListsController {
  constructor(
    private readonly service: WaitingListsService,
    private readonly access: AccessService,
  ) {}

  @Get()
  async list(
    @Headers("x-organisation-id") organisationId: string,
    @Req() req: { actor?: ActorContext },
  ) {
    if (req.actor) {
      this.access.assertPermission(req.actor, "waiting-lists.read");
      this.access.assertSameOrganisation(req.actor.organisationId, organisationId);
    }
    return this.service.list(organisationId);
  }
}
