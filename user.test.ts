// user.test.ts
import { expect, test, vi } from 'vitest'
import { getUser } from './user'

vi.mock(import('./user'), () => ({
  getUser: vi.fn((): { id: number; name: string } => ({
    id: 99,
    name: 'Fake User',
  })),
}))

test('uses the fake module', () => {
  const user = getUser()
  expect(user.name).toBe('Fake User')
})