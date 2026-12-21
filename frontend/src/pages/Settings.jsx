import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Trash2, LogOut } from 'lucide-react'
import { PageHeader, ThemeOptions } from '../components/common/index.jsx'
import { Avatar, Badge, Button } from '../components/ui/index.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { errorMessage } from '../api/client.js'
import { formatDate } from '../utils/format.js'
import { ConfirmDelete } from './Overview.jsx'

export default function Settings(){
  const {developer,logout,removeAccount}=useAuth()
  const [remove,setRemove]=useState(false),[busy,setBusy]=useState(false)
  const toast=useToast(),navigate=useNavigate()
  async function signOut(){setBusy(true);try{await logout();navigate('/login',{replace:true})}catch(e){toast(errorMessage(e),true)}finally{setBusy(false)}}
  return <>
    <PageHeader title="Account settings" description="View your developer profile and customize appearance."/>
    <div className="panel details-panel"><div className="panel-heading"><Avatar name={developer.username} size="avatar-lg"/><div><h2>{developer.username}</h2><p>{developer.gmail}</p></div></div>
      <dl className="detail-list"><div><dt>Username</dt><dd>{developer.username}</dd></div><div><dt>Email</dt><dd>{developer.gmail}</dd></div><div><dt>Phone</dt><dd>{developer.phone||'—'}</dd></div><div><dt>Verified</dt><dd><Badge tone={developer.isVerified?'green':'neutral'}>{developer.isVerified===true?'Yes':developer.isVerified===false?'No':'Unknown'}</Badge></dd></div><div><dt>Joined</dt><dd>{formatDate(developer.createdAt)}</dd></div></dl>
    </div>
    <div className="panel details-panel"><h2>Appearance</h2><p className="muted">Choose how your console looks on this device.</p><ThemeOptions/></div>
    <div className="panel danger-panel"><div><h2>Sign out</h2><p>End your developer session on this device.</p></div><Button variant="secondary" busy={busy} onClick={signOut}><LogOut size={17}/> Sign out</Button></div>
    <div className="panel danger-panel"><div><h2>Delete account</h2><p>Permanently delete your developer account and owned data.</p></div><Button variant="danger-outline" onClick={()=>setRemove(true)}><Trash2 size={17}/> Delete account</Button></div>
    {remove&&<ConfirmDelete title="Delete your account?" description="Your account and owned data will be deleted. This cannot be undone." expected="DELETE" action={removeAccount} onClose={()=>setRemove(false)} onDeleted={()=>{toast('Account deleted.');navigate('/login',{replace:true})}}/>}
  </>
}
