import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import { AddForm, Confirm, Input, Button } from '../../components/ui';
export default function UsersPage() {
  const { projectId } = useParams();
  const qc = useQueryClient();
  const [text, setText] = useState('');
  const [search, setSearch] = useState({ q: '', page: 1 });
  useEffect(() => { const t = setTimeout(() => setSearch((s) => (s.q === text ? s : { q: text, page: 1 })), 300); return () => clearTimeout(t); }, [text]);
  const base = `/projects/${projectId}`;
  const list = useQuery({ queryKey: [projectId, 'users', search], queryFn: async () => (await api.get(`${base}/users`, { params: search })).data, placeholderData: (prev, q) => (q?.queryKey[0] === projectId ? prev : undefined) });
  const access = useQuery({ queryKey: [projectId, 'access'], queryFn: async () => (await api.get(`${base}/roles`)).data });
  const act = useMutation({ mutationFn: (config) => api(config), onSuccess: () => qc.invalidateQueries({ queryKey: [projectId, 'users'] }) });
  const pages = Math.max(1, Math.ceil((list.data?.total || 0) / 10));
  const go = (n) => setSearch({ ...search, page: n });
  const patch = (u, data) => act.mutate({ method: 'patch', url: `${base}/users/${u.id}`, data });
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Users</h1>
      <AddForm label="New user email" type="email" onAdd={(email, reset) => act.mutate({ method: 'post', url: `${base}/users`, data: { email } }, { onSuccess: reset })} />
      <Input label="Search by email" value={text} onChange={(e) => setText(e.target.value)} />
      {list.isLoading && <p>Loading…</p>}{list.isError && <p role="alert">Could not load users.</p>}
      {list.data?.total === 0 && <p>No users found.</p>}
      <div className="overflow-x-auto"><table className="w-full text-sm"><tbody>
        {list.data?.items.map((u) => <tr key={u.id} className="border-b border-neutral-500/30">
          <td className="py-2 pr-3">{u.email}</td><td>{u.banned ? 'Banned' : 'Active'}</td>
          <td><select aria-label={`Role for ${u.email}`} className="bg-white dark:bg-black" value={u.role} onChange={(e) => patch(u, { role: e.target.value })}>
            <option value="">No role</option>{access.data?.roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></td>
          <td><button className="underline" onClick={() => patch(u, { banned: !u.banned })}>{u.banned ? 'Unban' : 'Ban'}</button></td>
          <td><Confirm label="Delete" title={`Delete ${u.email}?`} onConfirm={() => act.mutate({ method: 'delete', url: `${base}/users/${u.id}` })} /></td>
        </tr>)}
      </tbody></table></div>
      <div className="flex items-center gap-3"><Button disabled={search.page <= 1} onClick={() => go(search.page - 1)}>Previous</Button><span>Page {search.page} of {pages}</span><Button disabled={search.page >= pages} onClick={() => go(search.page + 1)}>Next</Button></div>
    </section>
  );
}
