import { useState } from 'react'
import { Link, useNavigate, useOutletContext } from 'react-router-dom'
import { Users, Shield, CheckCircle2, Boxes, ArrowUpRight, Pencil, Trash2, Copy } from 'lucide-react'
import { PageHeader } from '../components/common.jsx'
import { Button, Field, Modal } from '../components/ui.jsx'
import { FormError, Resource } from '../components/feedback.jsx'
import { ProjectForm } from './Projects.jsx'
import { projectApi } from '../api/project.api.js'
import { userApi } from '../api/user.api.js'
import { roleApi } from '../api/role.api.js'
import { useResource } from '../utils/useResource.js'
import { formatDate } from '../utils/format.js'
import { useToast } from '../context/ToastContext.jsx'
import { errorMessage } from '../api/client.js'
import TenantApiPanel from '../components/TenantApiPanel.jsx'

export function ConfirmDelete({ title, description, expected, action, onClose, onDeleted }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function submit(e) {
    e.preventDefault(); if(text!==expected)return
    setBusy(true); setError('')
    try { await action(); onDeleted(); onClose() }
    catch(e){setError(errorMessage(e))}
    finally{setBusy(false)}
  }
  return <Modal title={title} description={description} onClose={onClose} busy={busy}><form className="form-stack" onSubmit={submit}>
    <Field label={'Type '+expected+' to confirm'}><input autoFocus autoComplete="off" value={text} onChange={e=>setText(e.target.value)} disabled={busy}/></Field>
    <FormError message={error}/><div className="modal-actions"><Button variant="secondary" disabled={busy} onClick={onClose}>Cancel</Button><Button variant="danger" type="submit" disabled={text!==expected} busy={busy}>Delete permanently</Button></div>
  </form></Modal>
}
export default function Overview() {
  const {project, projectId, refreshProject} = useOutletContext()
  const users = useResource(userApi.all, projectId)
  const roles = useResource(roleApi.all, projectId)
  const [edit, setEdit] = useState(false)
  const [remove, setRemove] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()
  const base='/projects/'+encodeURIComponent(projectId)
  return <>
    <PageHeader title="Overview" description={'Manage '+project.name+' and its users and roles.'} action={<Button variant="secondary" onClick={()=>setEdit(true)}><Pencil size={16}/> Edit project</Button>}/>
    <div className="stats-grid">
      <div className="panel stat"><span className="stat-icon"><Users size={20}/></span><small>Total users</small><strong>{users.loading?'…':users.error?'—':users.data.length}</strong><Link to={base+'/users'}>View users <ArrowUpRight size={14}/></Link></div>
      <div className="panel stat"><span className="stat-icon green"><CheckCircle2 size={20}/></span><small>Active users</small><strong>{users.loading?'…':users.error?'—':users.data.filter(u=>u.isActive===true).length}</strong><span className="muted">Across this project</span></div>
      <div className="panel stat"><span className="stat-icon"><Shield size={20}/></span><small>Custom roles</small><strong>{roles.loading?'…':roles.error?'—':roles.data.length}</strong><Link to={base+'/roles'}>View roles <ArrowUpRight size={14}/></Link></div>
    </div>
    {(users.error || roles.error)&&<div className="panel inline-error"><FormError message={users.error || roles.error}/><Button variant="secondary" onClick={()=>{users.reload();roles.reload()}}>Retry metrics</Button></div>}
    <div className="panel details-panel"><div className="panel-heading"><span className="project-icon"><Boxes size={24}/></span><div><h2>Project details</h2><p>Application information</p></div></div>
      <dl className="detail-list"><div><dt>Name</dt><dd>{project.name}</dd></div><div><dt>Description</dt><dd>{project.description||'—'}</dd></div><div><dt>Project ID</dt><dd className="id-value"><code>{project.id}</code><button className="icon-btn" aria-label="Copy project ID" onClick={async()=>{try{await navigator.clipboard.writeText(project.id);toast('Project ID copied.')}catch{toast('Could not copy. Select the ID manually.',true)}}}><Copy size={16}/></button></dd></div><div><dt>Created</dt><dd>{formatDate(project.createdAt)}</dd></div></dl>
    </div>
    <TenantApiPanel projectId={projectId}/>
    <div className="panel danger-panel"><div><h2>Delete project</h2><p>Permanently remove this project and its related data as handled by your backend.</p></div><Button variant="danger-outline" onClick={()=>setRemove(true)}><Trash2 size={17}/> Delete project</Button></div>
    {edit&&<ProjectForm project={project} onClose={()=>setEdit(false)} onSaved={refreshProject}/>}
    {remove&&<ConfirmDelete title="Delete project?" description="This cannot be undone." expected={project.name} action={()=>projectApi.remove(projectId)} onClose={()=>setRemove(false)} onDeleted={()=>{toast('Project deleted.');refreshProject();navigate('/projects',{replace:true})}}/>}
  </>
}
