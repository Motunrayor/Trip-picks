export const getTotalPages = (totalItems: number, pageSize: number) => {
  return Math.max(1, Math.ceil(totalItems / pageSize));
};

export const clampPage = (page: number, totalPages: number) => {
  if (!Number.isInteger(page) || page < 1) return 1;
  return Math.min(page, totalPages);
};

export const getPageItems = <T>(items: T[], page: number, pageSize: number) => {
  const displayPage = clampPage(page, getTotalPages(items.length, pageSize));
  const start = (displayPage - 1) * pageSize;
  return items.slice(start, start + pageSize);
};
