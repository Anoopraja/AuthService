import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import api from '../../services/api';
import { Button, Input } from '../../components/ui';
const schema = z.object({ email: z.string().email('Enter a valid email'), password: z.string().min(8, 'Use at least 8 characters') });
export default function LoginPage() {
  const [show, setShow] = useState(false);
  const qc = useQueryClient();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  const login = useMutation({ mutationFn: (v) => api.post('/auth/login', v), onSuccess: () => qc.resetQueries() });
  return (
    <main className="mx-auto mt-24 max-w-sm px-4">
      <h1 className="mb-1 text-2xl font-semibold">Sign in to Authservice</h1>
      <form noValidate onSubmit={handleSubmit((v) => login.mutate(v))} className="space-y-3">
        <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
        <Input label="Password" type={show ? 'text' : 'password'} error={errors.password?.message} {...register('password')} />
        <button type="button" className="text-sm underline" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'} password</button>
        <Button type="submit" className="w-full" disabled={login.isPending}>Sign in</Button>
      </form>
    </main>
  );
}
