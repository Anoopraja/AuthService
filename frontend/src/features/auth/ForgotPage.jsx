import { useMutation } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api, { isMock } from '../../services/api';
import { AddForm } from '../../components/ui';
export default function ForgotPage() {
  const send = useMutation({ mutationFn: (email) => api.post('/auth/forgot', { email }) });
  return (
    <main className="card mx-auto mt-24 max-w-sm space-y-4">
      <h1>Reset your password</h1>
      {send.isSuccess ? <p>{isMock ? 'Mock mode: no email was sent.' : 'If that account exists, a reset link is on its way.'}</p> : <AddForm label="Email" type="email" pending={send.isPending} onAdd={(v) => send.mutate(v)} />}
      <Link className="text-blue-500" to="/login">Back to sign in</Link>
    </main>
  );
}
