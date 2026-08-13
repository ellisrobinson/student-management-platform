import { ROLE_KEYS, PERMISSION_KEYS } from "@repo/permissions";

export default function DomainPage() {
  return (
    <>
      <h1>Domain & access model</h1>
      <p className="lede">
        Shared catalogues from <code>@repo/permissions</code> and status enums
        from <code>@repo/domain</code>. Full relational schema:
        <code> apps/api/src/database/schema.ts</code>.
      </p>
      <h2>Staff roles</h2>
      <pre>{ROLE_KEYS.join("\n")}</pre>
      <h2>Permission keys (sample)</h2>
      <pre>{PERMISSION_KEYS.slice(0, 12).join("\n") + "\n…"}</pre>
    </>
  );
}
