import { expect } from "vitest";

expect.extend({
    toBeEven(received: number) {
        const pass = received % 2 === 0;
        return{
            pass,
            message: () => `expected ${received} to be even`
        }
    }
})