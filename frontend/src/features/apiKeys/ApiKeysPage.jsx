import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api from '../../services/api';
import { Button, Confirm } from '../../components/ui';
export default function ApiKeysPage() {
  const { projectId } = useParams();
  const qc = useQueryClient();
  const url = `/projects/${projectId}/keys`;
  const [secret, setSecret] = useState('');
  const q = useQuery({ queryKey: [projectId, 'keys'], queryFn: async () => (await api.get(url)).data });
  const act = useMutation({ mutationFn: (c) => api(c), onSuccess: ({ data }, c) => {
    // The backend should return the full value only in this response
    setSecret(c.method === 'delete' ? '' : (data.find((k) => c.url.endsWith(k.id)) || data.at(-1))?.value || '');
    qc.invalidateQueries({ queryKey: [projectId] });
  } });
  const copy = () => navigator.clipboard.writeText(secret).then(() => toast.success('Key copied'), () => toast.error('Copy failed'));
  return (
    <section className="space-y-4">
      <h1>API keys</h1>
      <Button disabled={act.isPending} onClick={() => act.mutate({ method: 'post', url })}>Generate key</Button>
      {secret && <div className="card space-y-2"><p className="text-sm">Copy this key now.</p><code className="break-all">{secret}</code><Button className="ml-3" onClick={copy}>Copy</Button></div>}
      {q.isError && <p role="alert">Could not load keys.</p>}
      {q.data?.length === 0 && <p>No keys yet.</p>}
      <ul className="space-y-2">{q.data?.map((k) => <li key={k.id} className="card flex flex-wrap items-center gap-4"><code className="flex-1">sk_••••{k.value?.slice(-4)}</code>
        <Confirm label="Rotate" title="Rotate this key?" onConfirm={() => act.mutate({ method: 'patch', url: `${url}/${k.id}` })} />
        <Confirm label="Revoke" title="Revoke this key?" onConfirm={() => act.mutate({ method: 'delete', url: `${url}/${k.id}` })} /></li>)}</ul>
    </section>
  );
}
