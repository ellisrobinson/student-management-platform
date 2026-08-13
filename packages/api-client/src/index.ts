/** Typed REST client boundary for web/mobile consumers. */
export type OrganisationId = string;
export type ListCursor = string | null;

export interface Paginated<T> {
  items: T[];
  nextCursor: ListCursor;
}
