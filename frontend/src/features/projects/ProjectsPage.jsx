import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { AddForm } from '../../components/ui';
export default function ProjectsPage() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ['projects'], queryFn: async () => (await api.get('/projects')).data });
  const add = useMutation({ mutationFn: (name) => api.post('/projects', { name }), onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }) });
  return (
    <section className="space-y-5">
      <h1 className="text-xl font-semibold">Projects</h1>
      <AddForm label="New project name" pending={add.isPending} onAdd={(v, reset) => add.mutate(v, { onSuccess: reset })} />
      {q.isLoading && <p>Loading…</p>}{q.isError && <p role="alert">Could not load projects.</p>}
      {q.data?.length === 0 && <p>No projects yet. Add one above.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{q.data?.map((p) => <li key={p.id} className="card"><Link className="underline" to={`/projects/${p.id}/overview`}>{p.name}</Link></li>)}</ul>
    </section>
  );
}
