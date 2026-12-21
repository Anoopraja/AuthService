import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, ShieldCheck, Users, KeyRound, FolderKanban, CheckCircle2 } from 'lucide-react'
import { Brand, ThemeToggle } from '../components/common/index.jsx'
import { Button, Field } from '../components/ui/index.jsx'
import { FormError, Loader } from '../components/feedback/index.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useToast } from '../context/ToastContext.jsx'
import { developerApi } from '../api/developer.api.js'
import { errorMessage } from '../api/client.js'

export default function AuthPage({ register = false }) {
  const {developer, loading, login, error: sessionError, refresh} = useAuth()
  const navigate = useNavigate()
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [show, setShow] = useState(false)
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('')
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const body = {gmail:data.gmail.trim().toLowerCase(), password:data.password}
    try {
      if(register) {
        body.username = data.username.trim()
        if(!body.username) throw new Error('Enter your username.')
        if(data.phone?.trim()) body.phone = data.phone.trim()
        await developerApi.register(body)
        toast('Account created. Sign in to continue.')
        navigate('/login', {replace:true})
      } else {
        await login(body)
        navigate('/projects', {replace:true})
      }
    } catch(e) { setError(errorMessage(e)) }
    finally { setBusy(false) }
  }
  if(loading) return <Loader label="Checking session…"/>
  if(developer) return <Navigate to="/projects" replace/>
  return <div className="auth-shell">
    <div className="auth-main"><header className="auth-header"><Brand/><ThemeToggle/></header>
      <div className="auth-center"><div className="auth-form">
        <div className="auth-icon"><ShieldCheck size={27}/></div>
        <h1>{register?'Create your account':'Welcome back'}</h1>
        <p>{register?'Create a developer account to manage your applications.':'Sign in to your developer console.'}</p>
        {sessionError && <div className="session-error"><FormError message={sessionError}/><Button variant="ghost" onClick={refresh}>Retry connection</Button></div>}
        <form onSubmit={submit} className="form-stack">
          {register&&<Field label="Username"><input name="username" autoComplete="username" placeholder="Your username" required disabled={busy}/></Field>}
          <Field label="Email address"><input type="email" name="gmail" autoComplete="email" placeholder="you@example.com" required disabled={busy}/></Field>
          {register&&<Field label="Phone number (optional)"><input type="tel" name="phone" autoComplete="tel" placeholder="+91" disabled={busy}/></Field>}
          <Field label="Password"><div className="password-wrap"><input name="password" type={show?'text':'password'} autoComplete={register?'new-password':'current-password'} placeholder="Enter password" required disabled={busy}/><button type="button" className="icon-btn" aria-label={show?'Hide password':'Show password'} onClick={()=>setShow(v=>!v)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></Field>
          <FormError message={error}/>
          <Button type="submit" busy={busy} className="full-width">{register?'Create account':'Sign in'} <ArrowRight size={17}/></Button>
        </form>
        <div className="auth-switch">{register?'Already have an account?':'New to Auth Console?'} <Link to={register?'/login':'/register'}>{register?'Sign in':'Create account'}</Link></div>
      </div></div>
    </div>
    <aside className="auth-side"><div className="auth-art">
      <div className="orb orb-one"/><div className="orb orb-two"/>
      <div className="auth-art-content"><div className="auth-art-icon"><ShieldCheck size={34}/></div><h2>One place to manage application identities.</h2><p>Organize projects, define roles and manage your users from one developer console.</p>
        <div className="auth-feature"><span><FolderKanban size={20}/></span><div><strong>Projects</strong><small>Keep your applications organized</small></div><CheckCircle2 size={18}/></div>
        <div className="auth-feature"><span><Users size={20}/></span><div><strong>Users</strong><small>Manage project-specific identities</small></div><CheckCircle2 size={18}/></div>
        <div className="auth-feature"><span><KeyRound size={20}/></span><div><strong>Roles</strong><small>Define custom user roles</small></div><CheckCircle2 size={18}/></div>
      </div></div></aside>
  </div>
}
