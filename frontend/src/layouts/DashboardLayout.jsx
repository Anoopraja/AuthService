import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate, matchPath } from 'react-router-dom'
import { Boxes, FolderKanban, Users, Shield, Settings, LogOut, Menu, X, ChevronDown, LayoutDashboard } from 'lucide-react'
import { Brand, ThemeToggle } from '../components/common/index.jsx'
import { Avatar, Button } from '../components/ui/index.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { projectApi } from '../api/project.api.js'
import { errorMessage } from '../api/client.js'
import { useResource } from '../utils/useResource.js'

export default function DashboardLayout() {
  const { developer, logout } = useAuth()
  const projects = useResource(projectApi.all)
  const [mobile, setMobile] = useState(false)
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const id = matchPath('/projects/:projectId/*', location.pathname)?.params.projectId
  const activeProject = projects.data?.find(p=>p.id===id)
  const base = id ? '/projects/'+encodeURIComponent(id) : ''
  async function signOut() {
    setBusy(true)
    try { await logout(); navigate('/login', {replace:true}) }
    catch(e) { toast(errorMessage(e), true) }
    finally { setBusy(false) }
  }
  const close = () => setMobile(false)
  return <div className="shell">
    {mobile && <button className="mobile-overlay" aria-label="Close navigation" onClick={close}/>}
    <aside className={'sidebar ' + (mobile?'mobile-open':'')}>
      <div className="sidebar-brand"><Link to="/projects" onClick={close}><Brand/></Link><button className="icon-btn mobile-only" aria-label="Close navigation" onClick={close}><X size={19}/></button></div>
      <div className="workspace-label">Workspace</div>
      <div className="switcher">
        <span className="project-icon small"><Boxes size={17}/></span>
        <select aria-label="Switch project" value={id || ''} disabled={projects.loading} onChange={e=>{navigate(e.target.value?'/projects/'+encodeURIComponent(e.target.value):'/projects');close()}}>
          <option value="">{projects.loading?'Loading projects…':projects.error?'Projects unavailable':'All projects'}</option>
          {id && !activeProject && <option value={id}>Current project</option>}
          {projects.data?.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
        </select><ChevronDown size={14} className="switch-chevron"/>
      </div>
      <nav className="navigation" aria-label="Main navigation">
        <NavLink end to="/projects" onClick={close}><FolderKanban size={18}/> All projects</NavLink>
        {id && <><div className="workspace-label section-label">Manage project</div>
          <NavLink end to={base} onClick={close}><LayoutDashboard size={18}/> Overview</NavLink>
          <NavLink to={base+'/users'} onClick={close}><Users size={18}/> Users</NavLink>
          <NavLink to={base+'/roles'} onClick={close}><Shield size={18}/> Roles</NavLink>
        </>}
        <div className="workspace-label section-label">Preferences</div>
        <NavLink to="/settings" onClick={close}><Settings size={18}/> Account settings</NavLink>
      </nav>
      <div className="sidebar-footer">
        <div className="profile-line"><Avatar name={developer.username}/><div><strong>{developer.username}</strong><small>{developer.gmail}</small></div></div>
        <Button variant="ghost" className="logout" busy={busy} onClick={signOut}><LogOut size={17}/> Sign out</Button>
      </div>
    </aside>
    <div className="main-shell">
      <header className="topbar"><div className="topbar-left"><button className="icon-btn mobile-only" aria-label="Open navigation" onClick={()=>setMobile(true)}><Menu size={21}/></button>
        <span className="topbar-label">{id ? activeProject?.name || 'Project console' : 'Developer console'}</span></div>
        <div className="topbar-right"><ThemeToggle/><Link className="profile-link" to="/settings" aria-label="Account settings"><Avatar name={developer.username} size="avatar-sm"/></Link></div>
      </header>
      <main className="main-content"><Outlet context={{projects}}/></main>
    </div>
  </div>
}
