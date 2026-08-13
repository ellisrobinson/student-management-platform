import { Module } from "@nestjs/common";
import { ActivitySeriesController } from "./activity-series.controller.js";
import { ActivitySeriesService } from "./activity-series.service.js";

@Module({
  controllers: [ActivitySeriesController],
  providers: [ActivitySeriesService],
})
export class ActivitySeriesModule {}
