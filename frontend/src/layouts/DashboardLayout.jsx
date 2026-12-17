import { useState } from 'react';
import { NavLink, Outlet, useParams } from 'react-router-dom';
import api, { isMock } from '../services/api';
export default function DashboardLayout() {
  const { projectId } = useParams();
  const [open, setOpen] = useState(true);
  const cls = ({ isActive }) => (isActive ? 'font-semibold text-blue-600' : '');
  const logout = async () => { await api.post('/auth/logout'); window.location.assign('/login'); };
  return (
    <div className="min-h-screen md:flex">
      <aside className="border-neutral-500/30 p-4 md:border-r">
        <button aria-expanded={open} onClick={() => setOpen(!open)}>☰ Menu</button>
        {open && <nav className="mt-4 flex flex-wrap gap-4 md:w-40 md:flex-col">
          <NavLink to="/projects" end className={cls}>Projects</NavLink>
          {projectId && <>{[['overview', 'Overview'], ['keys', 'API keys'], ['sessions', 'Sessions']].map(([to, t]) => <NavLink key={to} to={`/projects/${projectId}/${to}`} className={cls}>{t}</NavLink>)}<NavLink to={`/projects/${projectId}/users`} className={cls}>Users</NavLink><NavLink to={`/projects/${projectId}/roles`} className={cls}>Roles</NavLink></>}
          <button className="text-left" onClick={() => document.documentElement.classList.toggle('dark')}>Toggle theme</button>
          <button className="text-left" onClick={logout}>Sign out</button>
        </nav>}
      </aside>
      <main className="min-w-0 flex-1 p-5">
        {isMock && <p className="mb-4 text-sm text-blue-600">Mock mode: sample data, reset on reload.</p>}
        <Outlet key={projectId} />
      </main>
    </div>
  );
}
