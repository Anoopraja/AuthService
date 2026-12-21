import { createContext, useContext, useState, useEffect } from 'react'
import { CheckCircle2, X, AlertCircle } from 'lucide-react'
const ToastContext = createContext(null)
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 5000); return () => clearTimeout(t) }, [toast])
  return <ToastContext.Provider value={(message, error = false) => setToast({ message, error })}>
    {children}
    {toast && <div className="toast" role={toast.error?'alert':'status'}>{toast.error?<AlertCircle size={19}/>:<CheckCircle2 size={19}/>}<span>{toast.message}</span><button className="icon-btn" onClick={()=>setToast(null)} aria-label="Dismiss notification"><X size={16}/></button></div>}
  </ToastContext.Provider>
}
export const useToast = () => useContext(ToastContext)
