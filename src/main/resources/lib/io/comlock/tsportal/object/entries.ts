export function entries<T>(o: { [key: string]: T }): [string, T][];
export function entries<T>(o: ArrayLike<T>): [`${number}`, T][];
export function entries(o: object): [string, unknown][];

export function entries(o: unknown): [string, unknown][] {
  if (o == null) {
    throw new TypeError('Cannot convert undefined or null to object');
  }

  return Object.keys(o as Record<string, unknown>).map(key => [key, (o as Record<string, unknown>)[key]]);
}
