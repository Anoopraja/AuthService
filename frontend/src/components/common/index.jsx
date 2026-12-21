import { Sun, Moon, Monitor, ChevronRight } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext.jsx'
export function Brand() { return <div className="brand"><span className="brand-mark"><img src="Symbol.jpg" alt="Auth Console Logo" /></span><span>Auth<span className="brand-accent">Console</span></span></div> }
export function ThemeToggle() {
  const { resolved, setTheme } = useTheme()
  return <button type="button" className="icon-btn" title={resolved === 'dark'?'Switch to light theme':'Switch to dark theme'} aria-label={resolved === 'dark'?'Switch to light theme':'Switch to dark theme'} onClick={()=>setTheme(resolved==='dark'?'light':'dark')}>{resolved==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button>
}
export function ThemeOptions() {
  const { theme, setTheme } = useTheme()
  return <div className="theme-options">{[['light', Sun, 'Light'], ['dark', Moon, 'Dark'], ['system', Monitor, 'System']].map(([value, Icon, label])=><button type="button" aria-pressed={theme===value} className={'theme-choice '+(theme===value?'selected':'')} key={value} onClick={()=>setTheme(value)}><div className={'theme-swatch '+value}><i/><i/><i/></div><span><Icon size={16}/>{label}</span></button>)}</div>
}
export function PageHeader({ title, description, action, eyebrow }) { return <header className="page-head"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{description&&<p>{description}</p>}</div>{action}</header> }
export function Crumb({ project, page }) { return <div className="breadcrumbs"><span>Projects</span><ChevronRight size={14}/><span>{project}</span>{page && <><ChevronRight size={14}/><strong>{page}</strong></>}</div> }
