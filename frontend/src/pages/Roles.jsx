import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Shield, Plus, Search as SearchIcon } from 'lucide-react'
import { PageHeader } from '../components/common/index.jsx'
import { Badge, Button, Field, Modal, Search } from '../components/ui/index.jsx'
import { EmptyState, FormError, Resource } from '../components/feedback/index.jsx'
import { roleApi } from '../api/role.api.js'
import { userApi } from '../api/user.api.js'
import { useResource } from '../utils/useResource.js'
import { errorMessage } from '../api/client.js'
import { useToast } from '../context/ToastContext.jsx'
import { formatDate } from '../utils/format.js'

function RoleForm({projectId,onClose,onSaved}){
  const [busy,setBusy]=useState(false),[error,setError]=useState('')
  const toast=useToast()
  async function submit(e){
    e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget))
    if(!data.name.trim()){setError('Enter a role name.');return}
    const body={name:data.name.trim(),description:data.description.trim(),isDefault:data.isDefault==='on'}
    setBusy(true);setError('')
    try{await roleApi.create(projectId,body);toast('Role created.');onSaved();onClose()}
    catch(e){setError(errorMessage(e))}
    finally{setBusy(false)}
  }
  return <Modal title="Create role" description="Define a role for users in this project." onClose={onClose} busy={busy}>
    <form className="form-stack" onSubmit={submit}>
      <Field label="Role name *"><input name="name" required autoFocus disabled={busy} placeholder="e.g. buyer"/></Field>
      <Field label="Description (optional)"><textarea name="description" rows="3" disabled={busy} placeholder="Describe this role"/></Field>
      <label className="checkbox-line"><input type="checkbox" name="isDefault" disabled={busy}/><div><strong>Default role</strong><small>Mark this role as the project default.</small></div></label>
      <FormError message={error}/><div className="modal-actions"><Button variant="secondary" disabled={busy} onClick={onClose}>Cancel</Button><Button type="submit" busy={busy}>Create role</Button></div>
    </form>
  </Modal>
}
export default function Roles(){
  const {projectId}=useOutletContext()
  const roles=useResource(roleApi.all,projectId)
  const users=useResource(userApi.all,projectId)
  const [open,setOpen]=useState(false),[search,setSearch]=useState('')
  return <>
    <PageHeader title="Roles" description="Define custom roles and see how users are assigned." action={<Button onClick={()=>setOpen(true)}><Plus size={18}/> Create role</Button>}/>
    <Resource resource={roles}>{items=>{
      const matched=items.filter(r=>(r.name+' '+(r.description||'')).toLowerCase().includes(search.toLowerCase().trim()))
      const counts=new Map()
      for(const user of users.data||[])counts.set(user.roleId,(counts.get(user.roleId)||0)+1)
      return <><div className="summary-line"><span><strong>{items.length}</strong> {items.length===1?'role':'roles'}</span><div className="search-wrap"><SearchIcon size={17}/><Search value={search} onChange={setSearch} placeholder="Search roles"/></div></div>
      {users.error&&<div className="notice"><span>User counts unavailable.</span><Button variant="ghost" onClick={users.reload}>Retry</Button></div>}
      {!matched.length?<div className="panel"><EmptyState icon={Shield} title={items.length?'No matching roles':'No roles yet'} description={items.length?'Try another search.':'Create a role to assign to new users.'} action={!items.length?<Button onClick={()=>setOpen(true)}><Plus size={16}/> Create role</Button>:null}/></div>:
      <div className="project-grid">{matched.map(r=><div key={r.id} className="panel role-card"><div className="project-card-top"><span className="project-icon"><Shield size={22}/></span>{r.isDefault&&<Badge tone="purple">Default</Badge>}</div><h2>{r.name}</h2><p>{r.description||'No description'}</p><div className="role-meta"><div><small>Assigned users</small><strong>{users.loading?'…':users.error?'—':counts.get(r.id)||0}</strong></div><div><small>Created</small><strong>{formatDate(r.createdAt)}</strong></div></div></div>)}</div>}
      </>
    }}</Resource>
    {open&&<RoleForm projectId={projectId} onClose={()=>setOpen(false)} onSaved={roles.reload}/>}
  </>
}
