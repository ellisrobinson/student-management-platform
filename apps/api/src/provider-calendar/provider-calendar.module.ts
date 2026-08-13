import { Module } from "@nestjs/common";
import { ProviderCalendarController } from "./provider-calendar.controller.js";
import { ProviderCalendarService } from "./provider-calendar.service.js";

@Module({
  controllers: [ProviderCalendarController],
  providers: [ProviderCalendarService],
})
export class ProviderCalendarModule {}
