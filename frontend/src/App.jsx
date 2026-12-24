import { Navigate, Outlet, Route, Routes, Link } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import { Loader, EmptyState } from './components/feedback.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import ProjectLayout from './layouts/ProjectLayout.jsx'
import AuthPage from './pages/Auth.jsx'
import Projects from './pages/Projects.jsx'
import Overview from './pages/Overview.jsx'
import Users from './pages/Users.jsx'
import Roles from './pages/Roles.jsx'
import Settings from './pages/Settings.jsx'
import AuthConsoleLanding from './components/LandingPage.jsx'
function Protected(){
  const {developer,loading}=useAuth()
  if(loading)return <Loader label="Checking session…"/>
  return developer?<Outlet/>:<Navigate to="/login" replace/>
}
export default function App(){  
  return <Routes>
    <Route path="/" element={<AuthConsoleLanding/>}/>
    <Route path="/login" element={<AuthPage key="login"/>}/>
    <Route path="/register" element={<AuthPage key="register" register/>}/>
    <Route element={<Protected/>}>
      <Route element={<DashboardLayout/>}>
        <Route path="/dashboard" element={<Navigate to="/projects" replace/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/projects/:projectId" element={<ProjectLayout/>}>
          <Route index element={<Overview/>}/>
          <Route path="users" element={<Users/>}/>
          <Route path="roles" element={<Roles/>}/>
        </Route>
        <Route path="/settings" element={<Settings/>}/>
        <Route path="*" element={<EmptyState title="Page not found" description="This page does not exist." action={<Link className="btn btn-primary" to="/projects">Back to projects</Link>}/>}/>
      </Route>
    </Route>
  </Routes>
}
