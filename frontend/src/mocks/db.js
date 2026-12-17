let session = false, seq = 100;
const projects = [{ id: 'p1', name: 'Sample store' }];
const users = { p1: Array.from({ length: 23 }, (_, i) => ({ id: `u${i}`, email: `user${i + 1}@example.test`, banned: false, role: '' })) };
const roles = { p1: [{ id: 'r1', name: 'editor', permissions: ['product:read'] }] };
const perms = { p1: ['product:create', 'product:read', 'order:manage', 'user:delete'] };
const keys = {}, sessions = {};
const fake = () => `sk_mock_not_real_${++seq}`;
export function handle(method, url, body = {}, params = {}) {
  const [a, pid, res, id] = url.split('/').filter(Boolean);
  if (a === 'auth') {
    if (pid === 'login' || pid === 'register') session = true;
    if (pid === 'logout') session = false;
    return session ? { signedIn: true } : null;
  }
  if (!pid) {
    if (method === 'post') {
      const p = { id: `p${++seq}`, name: body.name };
      projects.push(p); users[p.id] = []; roles[p.id] = []; perms[p.id] = [];
    }
    return projects;
  }
  if (res === 'users') {
    if (method === 'post') users[pid].unshift({ id: `u${++seq}`, email: body.email, banned: false, role: '' });
    if (method === 'patch') Object.assign(users[pid].find((u) => u.id === id), body);
    if (method === 'delete') users[pid] = users[pid].filter((u) => u.id !== id);
    const found = users[pid].filter((u) => u.email.includes(params.q || ''));
    const page = params.page || 1;
    return { items: found.slice((page - 1) * 10, page * 10), total: found.length };
  }
  if (res === 'keys') {
    keys[pid] ||= [];
    if (method === 'post') keys[pid].push({ id: `k${++seq}`, value: fake() });
    if (method === 'patch') keys[pid].find((k) => k.id === id).value = fake();
    if (method === 'delete') keys[pid] = keys[pid].filter((k) => k.id !== id);
    return keys[pid];
  }
  if (res === 'sessions') {
    sessions[pid] ||= pid === 'p1' ? [{ id: 's1', device: 'Laptop', browser: 'Firefox' }, { id: 's2', device: 'Phone', browser: 'Safari' }] : [];
    if (method === 'delete') sessions[pid] = sessions[pid].filter((s) => id && s.id !== id);
    return sessions[pid];
  }
  if (res === 'roles') {
    if (method === 'post') roles[pid].push({ id: `r${++seq}`, name: body.name, permissions: [] });
    if (method === 'patch') Object.assign(roles[pid].find((r) => r.id === id), body);
    if (method === 'delete') roles[pid] = roles[pid].filter((r) => r.id !== id);
  }
  if (res === 'permissions' && method === 'post' && !perms[pid].includes(body.name)) perms[pid].push(body.name);
  return { roles: roles[pid], permissions: perms[pid] };
}
export async function adapter(c) {
  const data = handle(c.method, c.url, c.data ? JSON.parse(c.data) : {}, c.params);
  return { data: structuredClone(data), status: 200, statusText: 'OK', headers: {}, config: c };
}
