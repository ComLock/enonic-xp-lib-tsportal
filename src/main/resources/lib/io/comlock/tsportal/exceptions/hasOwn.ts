// ObjectConstructor.hasOwn found in typescript/lib/lib.es2022.object.d.ts
export function hasOwn<T extends object>(
  object: T,
  property: PropertyKey
): property is keyof T {
  // Object.prototype.hasOwnProperty already in ES1 (1997)
  return Object.prototype.hasOwnProperty.call(object, property);
};
