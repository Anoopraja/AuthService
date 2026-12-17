import { test, expect } from 'vitest';
import { handle } from '../mocks/db';
test('users paginate and stay project-scoped', () => {
  expect(handle('get', '/projects/p1/users', {}, { page: 3 }).items).toHaveLength(3);
  const p = handle('post', '/projects', { name: 'x' }).at(-1);
  expect(handle('get', `/projects/${p.id}/users`).total).toBe(0);
});
