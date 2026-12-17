import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import { Confirm } from '../../components/ui';
export default function SessionsPage() {
  const { projectId } = useParams();
  const qc = useQueryClient();
  const url = `/projects/${projectId}/sessions`;
  const q = useQuery({ queryKey: [projectId, 'sessions'], queryFn: async () => (await api.get(url)).data });
  const revoke = useMutation({ mutationFn: (u) => api.delete(u), onSuccess: () => qc.invalidateQueries({ queryKey: [projectId] }) });
  return (
    <section className="space-y-4">
      <h1>Sessions</h1>
      {q.isError && <p role="alert">Could not load sessions.</p>}
      {q.data?.length === 0 && <p>No active sessions.</p>}
      {q.data?.length > 0 && <><Confirm label="Revoke all" title="Revoke all sessions?" onConfirm={() => revoke.mutate(url)} />
        <div className="card overflow-x-auto"><table className="w-full text-sm"><thead><tr><th>Device</th><th>Browser</th><th /></tr></thead>
          <tbody>{q.data.map((s) => <tr key={s.id}><td>{s.device}</td><td>{s.browser}</td><td><Confirm label="Revoke" title="Revoke this session?" onConfirm={() => revoke.mutate(`${url}/${s.id}`)} /></td></tr>)}</tbody></table></div></>}
    </section>
  );
}
