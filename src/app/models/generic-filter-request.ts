export type Operator =
  | 'eq' | 'ne' | 'like' | 'gt' | 'lt' | 'gte' | 'lte'
  | 'between' | 'in' | 'nin' | 'null' | 'notnull';

export interface FilterCriteria {
  operator: Operator;
  values?: any[];
  from?: any;
  to?: any;
}

export class GenericFilterRequest {
  filters?: { [key: string]: FilterCriteria } = {};
  and?: GenericFilterRequest[] = [];
  or?: GenericFilterRequest[] = [];
  not?: GenericFilterRequest;

  addFilter(
    field: string,
    operator: Operator,
    values: any[] = [],
    from: any = undefined,
    to: any = undefined
  ): this {
    this.filters ??= {};
    this.filters[field] = { operator, values, from, to };
    return this;
  }

  addAnd(filterRequest: GenericFilterRequest): this {
    this.and ??= [];
    this.and.push(filterRequest);
    return this;
  }

  addOr(filterRequest: GenericFilterRequest): this {
    this.or ??= [];
    this.or.push(filterRequest);
    return this;
  }

  setNot(filterRequest: GenericFilterRequest): this {
    this.not = filterRequest;
    return this;
  }

  toJSON(): object {
    const obj: any = {};
    if (this.filters && Object.keys(this.filters).length > 0) obj.filters = this.filters;
    if (this.and && this.and.length > 0) obj.and = this.and.map(f => f.toJSON());
    if (this.or && this.or.length > 0) obj.or = this.or.map(f => f.toJSON());
    if (this.not) obj.not = this.not.toJSON();
    return obj;
  }
}