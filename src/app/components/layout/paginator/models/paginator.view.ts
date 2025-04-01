export type Paginator = {
    totalItems: number;
    pageSize: number;
    currentPage: number;
    maxVisiblePages: number;
    pageSizeOptions: number[];
};

export function createPaginator(init?: Partial<Paginator>): Paginator {
    const paginator: Paginator = {
      totalItems: 0,
      pageSize: 10,
      currentPage: 1,
      maxVisiblePages: 5,
      pageSizeOptions: [10, 50, 100, 200],
      ...init,
    };
  
    if (paginator.pageSize <= 0) paginator.pageSize = 10;
    if (paginator.currentPage <= 0) paginator.currentPage = 1;
    if (paginator.maxVisiblePages <= 0) paginator.maxVisiblePages = 5;
  
    return paginator;
  }