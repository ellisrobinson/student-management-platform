import { Controller, Get, Headers, Req } from "@nestjs/common";
import { AccessService, type ActorContext } from "../access/access.service.js";
import { ActivitySeriesService } from "./activity-series.service.js";

@Controller("activity-series")
export class ActivitySeriesController {
  constructor(
    private readonly service: ActivitySeriesService,
    private readonly access: AccessService,
  ) {}

  @Get()
  async list(
    @Headers("x-organisation-id") organisationId: string,
    @Req() req: { actor?: ActorContext },
  ) {
    if (req.actor) {
      this.access.assertPermission(req.actor, "activities.read");
      this.access.assertSameOrganisation(req.actor.organisationId, organisationId);
    }
    return this.service.list(organisationId);
  }
}
