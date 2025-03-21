export class Paginator {
    totalItems: number = 0;
    pageSize: number = 10;
    currentPage: number = 1;
    maxVisiblePages: number = 5;

    constructor(init?: Partial<Paginator>) {
        Object.assign(this, init);
        if(this.pageSize<0) this.pageSize = 10;
        if(this.currentPage<0) this.currentPage = 1;
        if(this.maxVisiblePages<0) this.maxVisiblePages = 5;
    }
}