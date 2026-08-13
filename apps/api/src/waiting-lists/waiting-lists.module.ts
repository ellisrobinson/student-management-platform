import { Module } from "@nestjs/common";
import { WaitingListsController } from "./waiting-lists.controller.js";
import { WaitingListsService } from "./waiting-lists.service.js";

@Module({
  controllers: [WaitingListsController],
  providers: [WaitingListsService],
})
export class WaitingListsModule {}
