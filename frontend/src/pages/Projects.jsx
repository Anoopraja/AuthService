import { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { ArrowUpRight, Boxes, Plus, Search as SearchIcon, CalendarDays } from 'lucide-react'
import { PageHeader } from '../components/common/index.jsx'
import { Button, Field, Modal, Search } from '../components/ui/index.jsx'
import { EmptyState, FormError, Resource } from '../components/feedback/index.jsx'
import { projectApi } from '../api/project.api.js'
import { errorMessage } from '../api/client.js'
import { formatDate } from '../utils/format.js'
import { useToast } from '../context/ToastContext.jsx'

export function ProjectForm({ project, onClose, onSaved }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const toast = useToast()
  async function submit(e) {
    e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget))
    const name = data.name.trim()
    if(!name) {setError('Enter a project name.');return}
    const body = {name, description:data.description.trim()}
    setBusy(true); setError('')
    try {
      if(project) await projectApi.update(project.id, body)
      else await projectApi.create(body)
      toast(project?'Project updated.':'Project created.')
      onSaved(); onClose()
    } catch(e) {setError(errorMessage(e))}
    finally {setBusy(false)}
  }
  return <Modal title={project?'Edit project':'Create project'} description="Set a name and optional description for your application." onClose={onClose} busy={busy}>
    <form className="form-stack" onSubmit={submit}>
      <Field label="Project name *"><input name="name" defaultValue={project?.name || ''} autoFocus required disabled={busy} placeholder="e.g. DOCmed"/></Field>
      <Field label="Description (optional)"><textarea name="description" defaultValue={project?.description || ''} rows="4" disabled={busy} placeholder="What is this project for?"/></Field>
      <FormError message={error}/>
      <div className="modal-actions"><Button variant="secondary" disabled={busy} onClick={onClose}>Cancel</Button><Button type="submit" busy={busy}>{project?'Save changes':'Create project'}</Button></div>
    </form>
  </Modal>
}
export default function Projects() {
  const {projects} = useOutletContext()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)
  return <>
    <PageHeader title="Projects" description="Manage the applications connected to your authentication service." action={<Button onClick={()=>setOpen(true)}><Plus size={18}/> New project</Button>}/>
    <Resource resource={projects}>{items=>{
      const matches = items.filter(p=>(p.name+' '+(p.description||'')).toLowerCase().includes(search.toLowerCase().trim()))
      return <><div className="summary-line"><span><strong>{items.length}</strong> {items.length===1?'project':'projects'}</span><div className="search-wrap"><SearchIcon size={17}/><Search value={search} onChange={setSearch} placeholder="Search projects"/></div></div>
        {!items.length?<div className="panel"><EmptyState icon={Boxes} title="Create your first project" description="Add an application to start managing its users and roles." action={<Button onClick={()=>setOpen(true)}><Plus size={17}/> Create project</Button>}/></div>:!matches.length?<div className="panel"><EmptyState title="No matching projects" description="Try a different search."/></div>:<div className="project-grid">{matches.map(p=><Link className="project-card panel" key={p.id} to={'/projects/'+encodeURIComponent(p.id)}>
          <div className="project-card-top"><span className="project-icon"><Boxes size={24}/></span><ArrowUpRight size={19} className="muted"/></div><h2>{p.name}</h2><p>{p.description || 'No description'}</p><div className="project-card-bottom"><CalendarDays size={15}/> {formatDate(p.createdAt)}</div>
        </Link>)}</div>}
      </>}}
    </Resource>
    {open&&<ProjectForm onClose={()=>setOpen(false)} onSaved={projects.reload}/>}
  </>
}
