import { expect, test } from "vitest";

test("common matchers with types", () => {
    expect(2 + 2).toBe(4);

    const user:{name:string; age: number} = { name: "John", age: 30 };
    expect(user).toEqual({ name: "John", age: 30 });


    expect(true).toBeTruthy();
    expect(null).toBeFalsy();

    expect(10).toBeGreaterThan(5);

    expect("Hello World").toMatch(/World/);
    expect('hello').toContain('ell');

    const numbers:number[] = [1, 2, 3, 4, 5];
    expect(numbers).toContain(3);
})