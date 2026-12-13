import { beforeEach, expect, it, test } from "vitest";
import { describe } from "vitest";

describe("Math.sqrt", () => {
    test("returns the square root of perfect numbers", () => {
        expect(Math.sqrt(4)).toBe(2);
        expect(Math.sqrt(9)).toBe(3);
    });


    it("returns NaN for negative numbers", () => {
        expect(Math.sqrt(-1)).toBeNaN();
        expect(Math.sqrt(-100)).toBeNaN();
    });

});

describe("user service", () => {
    let userId:number;

    beforeEach(() => {
        userId = 42
    })

    it("returns the correct user id", () => {
        expect(userId).toBe(42)
    })
})