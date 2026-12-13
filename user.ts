// user.ts
export interface User {
  id: number
  name: string
}

export function getUser(): User {
  return { id: 1, name: 'Real User' }
}