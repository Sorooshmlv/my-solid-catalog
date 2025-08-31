// Sorting via Strategy pattern + Registry for OCP. UI depends on Sorter<T> abstraction.

export interface Sorter<T> {
  /** unique id used in UI state & URLs */
  readonly id: string;
  /** human-readable label */
  readonly label: string;
  sort(items: readonly T[]): T[];
}

export type Direction = "asc" | "desc";

export class NumberKeySorter<T> implements Sorter<T> {
  constructor(
    private readonly key: keyof T,
    public readonly id: string,
    public readonly label: string,
    private readonly dir: Direction = "asc"
  ) {}
  sort(items: readonly T[]): T[] {
    const k = this.key;
    const m = this.dir === "asc" ? 1 : -1;
    return [...items].sort((a, b) => (Number(a[k]) - Number(b[k])) * m);
  }
}

export class StringKeySorter<T> implements Sorter<T> {
  constructor(
    private readonly key: keyof T,
    public readonly id: string,
    public readonly label: string,
    private readonly dir: Direction = "asc",
    private readonly locale: string = "en"
  ) {}
  sort(items: readonly T[]): T[] {
    const k = this.key;
    const m = this.dir === "asc" ? 1 : -1;
    return [...items].sort(
      (a, b) => String(a[k]).localeCompare(String(b[k]), this.locale) * m
    );
  }
}

export class SortRegistry<T> {
  private map = new Map<string, Sorter<T>>();
  register(sorter: Sorter<T>): this {
    this.map.set(sorter.id, sorter);
    return this;
  }
  get(id: string): Sorter<T> {
    const s = this.map.get(id);
    if (!s) throw new Error(`Unknown sorter: ${id}`);
    return s;
  }
  entries(): { id: string; label: string }[] {
    return Array.from(this.map.values()).map((s) => ({
      id: s.id,
      label: s.label,
    }));
  }
}

export const applySort = <T>(items: readonly T[], sorter: Sorter<T>): T[] =>
  sorter.sort(items);
