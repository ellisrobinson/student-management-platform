import { PRODUCT } from "@repo/brand";

export default function HomePage() {
  return (
    <>
      <h1>{PRODUCT.tagline}</h1>
      <p className="lede">
        A multi-tenant TypeScript platform for leisure providers: organisation
        isolation, authentication, roles and permissions, household
        relationships, audit considerations, and a relational PostgreSQL domain
        model — presented as a portfolio demonstration.
      </p>
      <section className="grid" aria-label="Capabilities">
        <article className="panel">
          <h2>Organisation isolation</h2>
          <p>Composite foreign keys and request-scoped tenant headers keep data separated.</p>
        </article>
        <article className="panel">
          <h2>Roles & permissions</h2>
          <p>Staff role catalogues plus family relationship grants, including sensitive keys.</p>
        </article>
        <article className="panel">
          <h2>Household model</h2>
          <p>People, student profiles, households, and verified adult–learner links.</p>
        </article>
        <article className="panel">
          <h2>Programme operations</h2>
          <p>Locations, calendar terms, activity series, enrolments, trials, waiting lists.</p>
        </article>
      </section>
    </>
  );
}
