import { expect, test, vi } from "vitest";

test("tracks calls with typed mock", () => {
  // Specify the function signature: (a: number, b: number) => number
  const add = vi.fn((a: number, b: number): number => a + b);

  add(1, 2);

  expect(add).toHaveBeenCalledTimes(1);
  expect(add).toHaveBeenCalledWith(1, 2);
  expect(add).toHaveReturnedWith(3);

  const deduct = vi.fn((x: number, y: number): number => x - y);

  deduct(5, 3);

  expect(deduct).toHaveBeenCalledTimes(1);
  expect(deduct).toHaveBeenCalledWith(5, 3);
  expect(deduct).toHaveReturnedWith(2);
});



const market = {
  getApples: (): number => 100,
}

test('spy watches a typed method', () => {
  const spy = vi.spyOn(market, 'getApples')

  market.getApples()

  expect(spy).toHaveBeenCalledTimes(1)
  expect(spy).toHaveReturnedWith(100)
})