export const PaginationUtil = {
  getOffset(page: number, limit: number): number {
    const safePage = Math.max(1, page);
    const safeLimit = Math.max(1, limit);
    return (safePage - 1) * safeLimit;
  },
  getTotalPages(total: number, limit: number): number {
    const safeLimit = Math.max(1, limit);
    return Math.ceil(total / safeLimit);
  },
} as const;
