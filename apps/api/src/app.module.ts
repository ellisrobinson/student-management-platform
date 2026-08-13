import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { AccessModule } from "./access/access.module.js";
import { OrganisationScopeGuard } from "./access/organisation-scope.guard.js";
import { AuthenticationGuard } from "./authentication/authentication.guard.js";
import { AuthenticationModule } from "./authentication/authentication.module.js";
import { ActivitySeriesModule } from "./activity-series/activity-series.module.js";
import { EnrolmentsModule } from "./enrolments/enrolments.module.js";
import { HouseholdsModule } from "./households/households.module.js";
import { LocationsModule } from "./locations/locations.module.js";
import { PeopleModule } from "./people/people.module.js";
import { RelationshipsModule } from "./relationships/relationships.module.js";
import { ProviderCalendarModule } from "./provider-calendar/provider-calendar.module.js";
import { TrialsModule } from "./trials/trials.module.js";
import { WaitingListsModule } from "./waiting-lists/waiting-lists.module.js";
import { AuditModule } from "./audit/audit.module.js";

@Module({
  imports: [
    AuthenticationModule,
    AccessModule,
    AuditModule,
    PeopleModule,
    HouseholdsModule,
    RelationshipsModule,
    ProviderCalendarModule,
    LocationsModule,
    ActivitySeriesModule,
    EnrolmentsModule,
    TrialsModule,
    WaitingListsModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: AuthenticationGuard },
    { provide: APP_GUARD, useClass: OrganisationScopeGuard },
  ],
})
export class AppModule {}
