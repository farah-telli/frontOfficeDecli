export class PageableRequest {
  page: number;
  size: number;
  sort: string[];

  constructor(page: number = 0, size: number = 5) {
    this.page = page;
    this.size = size;
    this.sort = [];
  }

  /**
   * Set the page number (0-based).
   */
  setPage(page: number): this {
    this.page = page;
    return this;
  }

  /**
   * Set the page size.
   */
  setSize(size: number): this {
    this.size = size;
    return this;
  }

  /**
   * Add a sort field.
   */
  addSort(field: string, direction: 'ASC' | 'DESC' = 'ASC'): this {
    this.sort.push(`${field},${direction}`);
    return this;
  }

  /**
   * Build the query string for the request.
   */
  toQueryString(): string {
    const params: string[] = [];
    if (this.page !== undefined) params.push(`page=${this.page}`);
    if (this.size !== undefined) params.push(`size=${this.size}`);
    this.sort.forEach(sortParam => params.push(`sort=${encodeURIComponent(sortParam)}`));
    return params.length ? `?${params.join('&')}` : '';
  }
}
