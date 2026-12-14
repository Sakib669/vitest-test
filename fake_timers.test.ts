import { afterEach, beforeEach, expect, test, vi } from "vitest"

function delayedGreeting(callback: (msg: string) => void) {
  setTimeout(() => callback('hello'), 1000)
}

beforeEach(() => {
    vi.useFakeTimers()
})

afterEach(() => {
    vi.useRealTimers()
})

test('callback runs after 3 second', () => {
    const callback = vi.fn()

    delayedGreeting(callback)

    expect(callback).not.toHaveBeenCalled()

    vi.advanceTimersByTime(3000)

    expect(callback).toHaveBeenCalledWith('hello')

})