export {}

declare global {
  interface Array<T> {
    toSorted(compareFn?: ((a: T, b: T) => number) | undefined): Array<T>
    distinct(): Array<T>
  }
}

Array.prototype.toSorted = function <T>(
  compareFn?: ((a: T, b: T) => number) | undefined,
): Array<T> {
  const copy = [...this]
  copy.sort(compareFn)
  return copy
}

const distinct = function <T>(value: T, index: number, self: Array<T>) {
  return self.indexOf(value) == index
}

Array.prototype.distinct = function <T>(): Array<T> {
  return this.filter(distinct)
}
