import { AlertCircle, FolderOpen, LoaderCircle } from 'lucide-react'
import { Button } from '../ui/index.jsx'
export function Loader({ label = 'Loading…' }) { return <div className="state" role="status"><LoaderCircle size={25} className="spin"/><span>{label}</span></div> }
export function ErrorState({ message, retry }) { return <div className="state" role="alert"><AlertCircle size={26}/><p>{message}</p>{retry && <Button variant="secondary" onClick={retry}>Try again</Button>}</div> }
export function EmptyState({ title, description, action, icon: Icon = FolderOpen }) { return <div className="state"><span className="empty-icon"><Icon size={24}/></span><h3>{title}</h3><p>{description}</p>{action}</div> }
export function FormError({ message }) { return message ? <div className="form-error" role="alert"><AlertCircle size={16}/><span>{message}</span></div> : null }
export function Resource({ resource, children }) {
  if (resource.loading) return <Loader/>
  if (resource.error) return <ErrorState message={resource.error} retry={resource.reload}/>
  return children(resource.data)
}
