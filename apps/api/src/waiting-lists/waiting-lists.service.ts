import { Injectable } from "@nestjs/common";

/** Portfolio service stub — real build uses Drizzle queries scoped by organisationId. */
@Injectable()
export class WaitingListsService {
  async list(organisationId: string) {
    return { organisationId, items: [] as const };
  }
}
