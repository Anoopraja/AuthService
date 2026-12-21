import { useEffect, useRef, useId } from 'react'
import { X, LoaderCircle } from 'lucide-react'
import { initials } from '../../utils/format.js'

export function Button({ children, variant = 'primary', busy = false, disabled, className = '', type = 'button', ...props }) {
  return <button type={type} className={'btn btn-' + variant + ' ' + className} disabled={disabled || busy} {...props}>{busy && <LoaderCircle className="spin" size={16}/>} {children}</button>
}
export function Field({ label, children, hint }) {
  return <label className="field"><span>{label}</span>{children}{hint && <small>{hint}</small>}</label>
}
export function Badge({ children, tone = 'neutral' }) { return <span className={'badge badge-' + tone}><i/>{children}</span> }
export function Avatar({ name, size = '' }) { return <span className={'avatar ' + size} aria-hidden="true">{initials(name)}</span> }
export function Modal({ title, description, children, onClose, busy = false }) {
  const ref = useRef(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    const active = document.activeElement
    dialog.showModal()
    return () => { dialog.close(); active?.focus?.() }
  }, [])
  return <dialog ref={ref} className="modal" aria-labelledby={titleId}
    onCancel={e => { e.preventDefault(); if (!busy) onClose() }}
    onClick={e => { if (e.target === ref.current && !busy) onClose() }}>
    <div className="modal-body">
      <div className="modal-head"><div><h2 id={titleId}>{title}</h2>{description && <p>{description}</p>}</div>
        <button type="button" className="icon-btn" aria-label="Close dialog" disabled={busy} onClick={onClose}><X size={19}/></button></div>
      {children}
    </div>
  </dialog>
}
export function Search({ value, onChange, placeholder = 'Search…' }) {
  return <input type="search" aria-label={placeholder} placeholder={placeholder} className="search-input" value={value} onChange={e=>onChange(e.target.value)}/>
}
