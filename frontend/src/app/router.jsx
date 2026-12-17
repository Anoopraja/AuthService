import { createBrowserRouter, Link } from 'react-router-dom';
import { Guard } from '../guards';
const page = (load) => async () => ({ Component: (await load()).default });
const Problem = () => <main className="p-10">This page could not be shown. <Link className="underline" to="/projects">Go to projects</Link></main>;
export default createBrowserRouter([
  { path: '/', lazy: page(() => import('../features/landing/LandingPage')), errorElement: <Problem /> },
  { path: '/forgot-password', lazy: page(() => import('../features/auth/ForgotPage')), errorElement: <Problem /> },
  { path: '/register', element: <Guard guest />, errorElement: <Problem />, children: [{ index: true, lazy: page(() => import('../features/auth/LoginPage')) }] },
  { path: '/login', element: <Guard guest />, errorElement: <Problem />, children: [{ index: true, lazy: page(() => import('../features/auth/LoginPage')) }] },
  { element: <Guard />, errorElement: <Problem />, children: [{ lazy: page(() => import('../layouts/DashboardLayout')), children: [
    { path: '/projects', lazy: page(() => import('../features/projects/ProjectsPage')) },
    { path: '/projects/:projectId/overview', lazy: page(() => import('../features/overview/OverviewPage')) },
    { path: '/projects/:projectId/keys', lazy: page(() => import('../features/apiKeys/ApiKeysPage')) },
    { path: '/projects/:projectId/sessions', lazy: page(() => import('../features/sessions/SessionsPage')) },
    { path: '/projects/:projectId/users', lazy: page(() => import('../features/users/UsersPage')) },
    { path: '/projects/:projectId/roles', lazy: page(() => import('../features/roles/RolesPage')) },
  ] }] },
  { path: '*', element: <Problem /> },
]);
