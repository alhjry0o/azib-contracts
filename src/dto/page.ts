// Pagination DTO. Pure constructors; no IO and no cursor invention.
export interface Page<T> {
  readonly items: readonly T[];
  readonly total: number;
  readonly limit: number;
  readonly offset: number;
  readonly hasMore: boolean;
}

export const DEFAULT_PAGE_LIMIT = 20;

export function makePage<T>(
  items: readonly T[],
  total: number,
  limit: number = DEFAULT_PAGE_LIMIT,
  offset: number = 0,
): Page<T> {
  const safeLimit = Number.isInteger(limit) && limit > 0 ? limit : DEFAULT_PAGE_LIMIT;
  const safeOffset = Number.isInteger(offset) && offset >= 0 ? offset : 0;
  const safeTotal = Number.isInteger(total) && total >= 0 ? total : 0;
  return Object.freeze({
    items: Object.freeze([...items]),
    total: safeTotal,
    limit: safeLimit,
    offset: safeOffset,
    hasMore: safeOffset + items.length < safeTotal,
  });
}

export function emptyPage<T>(limit: number = DEFAULT_PAGE_LIMIT): Page<T> {
  return makePage<T>([], 0, limit, 0);
}

/** Slices an in-memory list with the same arithmetic the server must use. */
export function pageFromList<T>(
  rows: readonly T[],
  limit: number = DEFAULT_PAGE_LIMIT,
  offset: number = 0,
): Page<T> {
  const base = makePage<T>([], rows.length, limit, offset);
  return makePage(rows.slice(base.offset, base.offset + base.limit), rows.length, base.limit, base.offset);
}
