import { expect, test } from "vitest";

function toUpperCase(str: string): string {
  return str.toUpperCase();
}

test("toUpperCase ", () => {
  const result = toUpperCase("hello");

  expect(result).toMatchSnapshot("HELLO");
  expect(toUpperCase("hello")).toMatchSnapshot("HELLO");
  expect(toUpperCase("world")).toMatchSnapshot("WORLD");
  expect(toUpperCase("vitest")).toMatchSnapshot("VITEST");
});


test('toUpperCase inline', () => {
  const result = toUpperCase('foobar')
  expect(result).toMatchInlineSnapshot(`"FOOBAR"`)
})