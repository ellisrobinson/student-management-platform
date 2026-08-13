/** Shared validation contracts boundary (Zod/schemas live here in a full build). */
export type NonEmptyString = string & { readonly __brand: "NonEmptyString" };

export function assertNonEmpty(value: string, field: string): NonEmptyString {
  const trimmed = value.trim();
  if (!trimmed) throw new Error(`${field} must not be blank`);
  return trimmed as NonEmptyString;
}
