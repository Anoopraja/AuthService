import { Link, NavLink, Outlet, useOutletContext, useParams } from 'react-router-dom'
import { ArrowLeft, LayoutDashboard, Users, Shield } from 'lucide-react'
import { projectApi } from '../api/project.api.js'
import { useResource } from '../utils/useResource.js'
import { Resource } from '../components/feedback/index.jsx'

export default function ProjectLayout() {
  const { projectId } = useParams()
  const {projects} = useOutletContext()
  const projectResource = useResource(projectApi.get, projectId)
  const base = '/projects/'+encodeURIComponent(projectId)
  return <Resource resource={projectResource}>{project=>
    <div key={projectId}>
      <div className="project-heading"><Link to="/projects" className="back-link"><ArrowLeft size={15}/> All projects</Link><span className="muted">/</span><strong>{project.name}</strong></div>
      <nav className="project-tabs" aria-label="Project navigation">
        <NavLink end to={base}><LayoutDashboard size={16}/> Overview</NavLink>
        <NavLink to={base+'/users'}><Users size={16}/> Users</NavLink>
        <NavLink to={base+'/roles'}><Shield size={16}/> Roles</NavLink>
      </nav>
      <Outlet context={{project, projectId, refreshProject:()=>{projectResource.reload();projects.reload()}}}/>
    </div>
  }</Resource>
}
