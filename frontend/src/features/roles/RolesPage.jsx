import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import { AddForm, Confirm } from '../../components/ui';
export default function RolesPage() {
  const { projectId } = useParams();
  const qc = useQueryClient();
  const base = `/projects/${projectId}`;
  const q = useQuery({ queryKey: [projectId, 'access'], queryFn: async () => (await api.get(`${base}/roles`)).data });
  const act = useMutation({ mutationFn: (config) => api(config), onSuccess: () => qc.invalidateQueries({ queryKey: [projectId] }) });
  const add = (kind) => (name, reset) => act.mutate({ method: 'post', url: `${base}/${kind}`, data: { name } }, { onSuccess: reset });
  const toggle = (r, p) => act.mutate({ method: 'patch', url: `${base}/roles/${r.id}`, data: { permissions: r.permissions.includes(p) ? r.permissions.filter((x) => x !== p) : [...r.permissions, p] } });
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Roles and permissions</h1>
      <div className="flex flex-wrap gap-4"><AddForm label="New role" onAdd={add('roles')} /><AddForm label="New permission (resource:action)" onAdd={add('permissions')} /></div>
      <p className="text-sm">These controls are not a security boundary. Your backend must authorize every request.</p>
      {q.isLoading && <p>Loading…</p>}{q.isError && <p role="alert">Could not load roles.</p>}
      {q.data?.roles.length === 0 && <p>No roles yet. Add one above.</p>}
      <div className="overflow-x-auto"><table className="text-sm">
        <thead><tr><th className="pr-6 text-left">Permission</th>{q.data?.roles.map((r) => <th key={r.id} className="px-3">{r.name} <Confirm label="Delete" title={`Delete role ${r.name}?`} onConfirm={() => act.mutate({ method: 'delete', url: `${base}/roles/${r.id}` })} /></th>)}</tr></thead>
        <tbody>{q.data?.permissions.map((p) => <tr key={p}><td className="py-1">{p}</td>{q.data.roles.map((r) => <td key={r.id} className="text-center"><input type="checkbox" aria-label={`${r.name} ${p}`} disabled={act.isPending} checked={r.permissions.includes(p)} onChange={() => toggle(r, p)} /></td>)}</tr>)}</tbody>
      </table></div>
    </section>
  );
}
