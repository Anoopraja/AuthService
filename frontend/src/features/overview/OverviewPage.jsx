import { useQueries } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import api from '../../services/api';
export default function OverviewPage() {
  const { projectId } = useParams();
  const results = useQueries({ queries: ['users', 'roles', 'keys', 'sessions'].map((k) => ({ queryKey: [projectId, 'stat', k], queryFn: async () => (await api.get(`/projects/${projectId}/${k}`)).data })) });
  const [u, r, k, s] = results.map((x) => x.data);
  const stats = [['Users', u?.total, 'users'], ['Roles', r?.roles.length, 'roles'], ['API keys', k?.length, 'keys'], ['Active sessions', s?.length, 'sessions']];
  return (
    <section className="space-y-5">
      <h1>Overview</h1>
      {results.some((x) => x.isError) && <p role="alert">Some figures could not be loaded.</p>}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{stats.map(([t, v, to]) => <Link key={t} to={`/projects/${projectId}/${to}`} className="card"><p className="text-sm opacity-70">{t}</p><p className="text-3xl font-semibold text-blue-500">{v ?? '…'}</p></Link>)}</div>
    </section>
  );
}
