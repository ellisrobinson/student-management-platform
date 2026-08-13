import { Controller, Get, Headers, Req } from "@nestjs/common";
import { AccessService, type ActorContext } from "../access/access.service.js";
import { LocationsService } from "./locations.service.js";

@Controller("locations")
export class LocationsController {
  constructor(
    private readonly service: LocationsService,
    private readonly access: AccessService,
  ) {}

  @Get()
  async list(
    @Headers("x-organisation-id") organisationId: string,
    @Req() req: { actor?: ActorContext },
  ) {
    if (req.actor) {
      this.access.assertPermission(req.actor, "locations.read");
      this.access.assertSameOrganisation(req.actor.organisationId, organisationId);
    }
    return this.service.list(organisationId);
  }
}
