import { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { UserPlus, Users as UsersIcon, Search as SearchIcon, Eye, EyeOff, ChevronLeft, ChevronRight } from 'lucide-react'
import { PageHeader } from '../components/common/index.jsx'
import { Avatar, Badge, Button, Field, Modal, Search } from '../components/ui/index.jsx'
import { EmptyState, FormError, Resource } from '../components/feedback/index.jsx'
import { userApi } from '../api/user.api.js'
import { roleApi } from '../api/role.api.js'
import { useResource } from '../utils/useResource.js'
import { errorMessage } from '../api/client.js'
import { formatDate } from '../utils/format.js'
import { useToast } from '../context/ToastContext.jsx'

function UserForm({ projectId, roles, onClose, onSaved }) {
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const [show,setShow]=useState(false)
  const toast=useToast()
  async function submit(e){
    e.preventDefault(); const data=Object.fromEntries(new FormData(e.currentTarget))
    const body={username:data.username.trim(),email:data.email.trim().toLowerCase(),password:data.password,roleId:data.roleId}
    if(!body.username||!roles.some(role=>role.id===body.roleId)){setError('Enter a username and select a valid project role.');return}
    if(data.phone.trim())body.phone=data.phone.trim()
    setBusy(true);setError('')
    try{await userApi.create(projectId,body);toast('User created.');onSaved();onClose()}
    catch(e){setError(errorMessage(e))}
    finally{setBusy(false)}
  }
  return <Modal title="Add user" description="Create an identity for this project." onClose={onClose} busy={busy}>
    <form onSubmit={submit} className="form-stack">
      <Field label="Username *"><input autoFocus name="username" required disabled={busy} placeholder="Username"/></Field>
      <Field label="Email *"><input name="email" type="email" required disabled={busy} placeholder="user@example.com"/></Field>
      <Field label="Password *"><div className="password-wrap"><input name="password" autoComplete="new-password" type={show?'text':'password'} required disabled={busy}/><button type="button" className="icon-btn" aria-label={show?'Hide password':'Show password'} onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></Field>
      <Field label="Role *"><select name="roleId" required disabled={busy} defaultValue={roles.find(r=>r.isDefault)?.id || ''}><option value="" disabled>Select role</option>{roles.map(r=><option key={r.id} value={r.id}>{r.name}{r.isDefault?' (default)':''}</option>)}</select></Field>
      <Field label="Phone (optional)"><input name="phone" type="tel" disabled={busy} placeholder="+91"/></Field>
      <FormError message={error}/><div className="modal-actions"><Button variant="secondary" disabled={busy} onClick={onClose}>Cancel</Button><Button type="submit" busy={busy}>Create user</Button></div>
    </form>
  </Modal>
}
const PAGE_SIZE=10
export default function Users(){
  const {projectId}=useOutletContext()
  const users=useResource(userApi.all,projectId)
  const roles=useResource(roleApi.all,projectId)
  const [search,setSearch]=useState('')
  const [roleFilter,setRoleFilter]=useState('')
  const [status,setStatus]=useState('')
  const [page,setPage]=useState(1)
  const [open,setOpen]=useState(false)
  const canCreate=!!roles.data?.length&&!roles.error&&!roles.loading
  return <>
    <PageHeader title="Users" description="View and create user accounts for this project." action={<Button disabled={!canCreate} onClick={()=>setOpen(true)}><UserPlus size={18}/> Add user</Button>}/>
    {roles.error&&<div className="panel inline-error"><FormError message={'Could not load roles: '+roles.error}/><Button variant="secondary" onClick={roles.reload}>Retry roles</Button></div>}
    {!roles.loading&&!roles.error&&!roles.data.length&&<div className="notice"><span>Create a project role before adding a user.</span><Link to={'/projects/'+encodeURIComponent(projectId)+'/roles'}>Create role →</Link></div>}
    <Resource resource={users}>{items=>{
      const roleMap=new Map((roles.data||[]).map(r=>[r.id,r.name]))
      const matched=items.filter(u=>(u.username+' '+u.email).toLowerCase().includes(search.toLowerCase().trim())&&(!roleFilter||u.roleId===roleFilter)&&(!status||(status==='active'?u.isActive===true:u.isActive===false)))
      const pages=Math.max(1,Math.ceil(matched.length/PAGE_SIZE)),current=Math.min(page,pages)
      return <div className="panel table-panel">
        <div className="table-toolbar"><div><h2>All users <span className="count">{items.length}</span></h2></div><div className="filters"><div className="search-wrap"><SearchIcon size={16}/><Search value={search} onChange={v=>{setSearch(v);setPage(1)}} placeholder="Search users"/></div>
          <select aria-label="Filter by role" value={roleFilter} onChange={e=>{setRoleFilter(e.target.value);setPage(1)}} disabled={roles.loading||!!roles.error}><option value="">All roles</option>{roles.data?.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select>
          <select aria-label="Filter by status" value={status} onChange={e=>{setStatus(e.target.value);setPage(1)}}><option value="">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option></select>
        </div></div>
        {!matched.length?<EmptyState icon={UsersIcon} title={items.length?'No matching users':'No users yet'} description={items.length?'Change your search or filters.':'Create your first user after defining a role.'} action={!items.length&&canCreate?<Button onClick={()=>setOpen(true)}><UserPlus size={16}/> Add user</Button>:null}/>:<>
          <div className="table-scroll"><table><thead><tr><th>User</th><th>Role</th><th>Status</th><th>Verified</th><th>Created</th></tr></thead>
            <tbody>{matched.slice((current-1)*PAGE_SIZE,current*PAGE_SIZE).map(u=><tr key={u.id}><td><div className="user-cell"><Avatar name={u.username}/><div><strong>{u.username}</strong><small>{u.email}</small></div></div></td>
              <td>{roleMap.get(u.roleId)||'—'}</td><td><Badge tone={u.isActive===true?'green':'neutral'}>{u.isActive===true?'Active':u.isActive===false?'Inactive':'Unknown'}</Badge></td>
              <td><Badge tone={u.isVerified===true?'green':'neutral'}>{u.isVerified===true?'Yes':u.isVerified===false?'No':'Unknown'}</Badge></td><td className="nowrap">{formatDate(u.createdAt)}</td></tr>)}</tbody>
          </table></div><div className="table-footer"><span>{(current-1)*PAGE_SIZE+1}–{Math.min(current*PAGE_SIZE,matched.length)} of {matched.length}</span><div className="pagination"><Button variant="secondary" disabled={current===1} aria-label="Previous page" onClick={()=>setPage(current-1)}><ChevronLeft size={16}/></Button><span>{current} / {pages}</span><Button variant="secondary" disabled={current===pages} aria-label="Next page" onClick={()=>setPage(current+1)}><ChevronRight size={16}/></Button></div></div>
        </>}
      </div>
    }}</Resource>
    {open&&canCreate&&<UserForm projectId={projectId} roles={roles.data} onClose={()=>setOpen(false)} onSaved={users.reload}/>}
  </>
}
