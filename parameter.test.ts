import { expect, test } from "vitest";

function add(a: number, b: number): number {
  return a + b;
}

test.for([
    [1, 2, 3],
    [4, 5, 9],
    [10, 20, 30],
])("add(%i, %i) = %i", ([a, b, expected]) => {
  expect(add(a, b)).toBe(expected);
});