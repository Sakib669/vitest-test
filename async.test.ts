import { test, expect } from "vitest";

const fetchUser: (id: number) => Promise<{ id: number; name: string }> = (
  id: number,
) => {
  return Promise.resolve({ id, name: "John Doe" });
};

test("fetches user by id", async () => {
  const user = await fetchUser(1);

  expect(user.name).toBe("John Doe");
  expect(user.id).toBe(1);
  expect(user).toEqual({ id: 1, name: "John Doe" });
});

test("resolves to Alice", async () => {
  await expect(fetchUser(1)).resolves.toEqual({ id: 1, name: "John Doe" });
});

const fetchInvalidUser: (id?: number) => Promise<{ id: number; name: string }> = (
  id?: number,
) => {
  return Promise.reject(new Error("User not found"));
};

test("rejects with an error", async () => {
  await expect(fetchInvalidUser()).rejects.toThrow("User not found");
});


const fetchData: () => Promise<{ items: { id: number }[] }> = () => {
  return Promise.resolve({ items: [{ id: 1 }, { id: 2 }, { id: 3 }] });
};

test('callback is invoked', async () => {

  expect.hasAssertions()
  const data = await fetchData()
  data.items.forEach((item) => {
    expect(item.id).toBeDefined()
  })
})