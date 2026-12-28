interface PageRange {
  page: number;
  totalPages: number;
}

// Clamps the raw `?page=` value to a page that exists, so out-of-range URLs resolve
// to real content and share its canonical.
export function resolvePage(
  rawPage: string | undefined,
  itemCount: number,
  pageSize: number
): PageRange {
  const totalPages = Math.ceil(itemCount / pageSize);
  const requestedPage = Math.max(1, Math.floor(Number(rawPage)) || 1);
  return { totalPages, page: Math.min(requestedPage, Math.max(1, totalPages)) };
}

// Each page of a list holds different items, so it is its own canonical. Pointing
// page 2 at page 1 would hide the older entries from search engines.
export function getPageCanonical(basePath: string, page: number): string {
  return page > 1 ? `${basePath}?page=${page}` : basePath;
}
