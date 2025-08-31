// Filtering via Specification pattern — Open for extension (add new specs) without
// touching consumers. Keeps UI dependent only on abstractions.

export interface Specification<T> {
  isSatisfiedBy(item: T): boolean;
}

export class AllSpec<T> implements Specification<T> {
  isSatisfiedBy(): boolean {
    return true;
  }
}

export class AndSpec<T> implements Specification<T> {
  constructor(private readonly specs: Specification<T>[]) {}
  isSatisfiedBy(item: T): boolean {
    return this.specs.every((s) => s.isSatisfiedBy(item));
  }
}

export class OrSpec<T> implements Specification<T> {
  constructor(private readonly specs: Specification<T>[]) {}
  isSatisfiedBy(item: T): boolean {
    return this.specs.some((s) => s.isSatisfiedBy(item));
  }
}

export const filterBy = <T>(items: readonly T[], spec: Specification<T>): T[] =>
  items.filter((i) => spec.isSatisfiedBy(i));
