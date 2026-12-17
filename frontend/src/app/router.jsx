import { createBrowserRouter, Navigate, Link } from 'react-router-dom';
import { Guard } from '../guards';
const page = (load) => async () => ({ Component: (await load()).default });
const Problem = () => <main className="p-10">This page could not be shown. <Link className="underline" to="/projects">Go to projects</Link></main>;
export default createBrowserRouter([
  { path: '/login', element: <Guard guest />, errorElement: <Problem />, children: [{ index: true, lazy: page(() => import('../features/auth/LoginPage')) }] },
  { element: <Guard />, errorElement: <Problem />, children: [{ lazy: page(() => import('../layouts/DashboardLayout')), children: [
    { path: '/', element: <Navigate to="/projects" replace /> },
    { path: '/projects', lazy: page(() => import('../features/projects/ProjectsPage')) },
    { path: '/projects/:projectId/users', lazy: page(() => import('../features/users/UsersPage')) },
    { path: '/projects/:projectId/roles', lazy: page(() => import('../features/roles/RolesPage')) },
  ] }] },
  { path: '*', element: <Problem /> },
]);
