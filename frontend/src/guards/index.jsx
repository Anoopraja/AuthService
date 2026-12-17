import { useQuery } from '@tanstack/react-query';
import { Navigate, Outlet } from 'react-router-dom';
import api from '../services/api';
export function Guard({ guest }) {
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ['me'], retry: false, queryFn: async () => (await api.get('/auth/me')).data });
  if (isLoading) return <p className="p-10">Loading…</p>;
  if (error && error.response?.status !== 401) return <p className="p-10">Cannot reach the server. <button className="underline" onClick={() => refetch()}>Retry</button></p>;
  const signedIn = !error && !!data;
  if (guest) return signedIn ? <Navigate to="/projects" replace /> : <Outlet />;
  return signedIn ? <Outlet /> : <Navigate to="/login" replace />;
}
