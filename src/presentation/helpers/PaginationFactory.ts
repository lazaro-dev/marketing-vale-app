export interface PaginationData<T = any> {
    data: T;
    meta: {
        per_page: number
        current_page: number
    }
}

export const PER_PAGE = 15;
export const PAGE = 1;

export class PaginationFactory {
    private static page: number = PAGE;
    private static perPage: number = PER_PAGE;

    private constructor() {

    }

    static query(pageQ?: number, perPageQ?: number) {
        this.page = pageQ ?? this.page;
        this.perPage = perPageQ ?? this.perPage;

        return {
            skip: (parseInt(this.page + ``) - 1) * this.perPage,
            take: parseInt(this.perPage + ``),
        }
    }

    static build<T = any>(data: any): PaginationData {
        return {
            data: data as T,
            meta: {
                per_page: this.page,
                current_page: this.perPage,
            }
        }
    }
}
