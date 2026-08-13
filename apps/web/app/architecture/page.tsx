export default function ArchitecturePage() {
  return (
    <>
      <h1>Architecture</h1>
      <p className="lede">
        pnpm + Turborepo monorepo with web, mobile, API, and worker apps, plus
        shared domain and permission packages.
      </p>
      <pre>{`apps/web        Next.js (App Router)
apps/api        NestJS + Fastify + Drizzle
apps/mobile     Expo boundary
apps/worker     PostgreSQL-backed jobs
packages/*      domain, permissions, validation, UI boundaries`}</pre>
    </>
  );
}
