import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Landing    from './pages/Landing.jsx';
import { Login, Register } from './pages/Auth.jsx';
import Dashboard  from './pages/Dashboard.jsx';
import Messages   from './pages/Messages.jsx';
import { BuildProfile, Browse, ProfileView, Interests, Subscribe, PaystackReturn, Settings } from './pages/Pages.jsx';
import { AdminDashboard, AdminProfiles, AdminUsers } from './pages/admin/Admin.jsx';

function Guard({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', background:'var(--cream)' }}>
      <div style={{ width:32, height:32, border:'3px solid var(--border)', borderTopColor:'var(--teal)', borderRadius:'50%', animation:'spin .7s linear infinite' }}/>
      <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
    </div>
  );
  if (!user) return <Navigate to="/login" replace/>;
  if (role && user.role !== role) return <Navigate to="/dashboard" replace/>;
  return children;
}

function Public({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace/>;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/"                 element={<Landing/>}/>
          <Route path="/login"            element={<Public><Login/></Public>}/>
          <Route path="/register"         element={<Public><Register/></Public>}/>
          <Route path="/dashboard"        element={<Guard><Dashboard/></Guard>}/>
          <Route path="/profile/build"    element={<Guard><BuildProfile/></Guard>}/>
          <Route path="/interests"        element={<Guard><Interests/></Guard>}/>
          <Route path="/messages"         element={<Guard><Messages/></Guard>}/>
          <Route path="/settings"         element={<Guard><Settings/></Guard>}/>
          <Route path="/browse"           element={<Guard><Browse/></Guard>}/>
          <Route path="/profile/:id"      element={<Guard><ProfileView/></Guard>}/>
          <Route path="/subscribe"        element={<Guard><Subscribe/></Guard>}/>
          <Route path="/subscribe/verify" element={<Guard><PaystackReturn/></Guard>}/>
          <Route path="/admin"            element={<Guard role="admin"><AdminDashboard/></Guard>}/>
          <Route path="/admin/profiles"   element={<Guard role="admin"><AdminProfiles/></Guard>}/>
          <Route path="/admin/users"      element={<Guard role="admin"><AdminUsers/></Guard>}/>
          <Route path="*"                 element={<Navigate to="/" replace/>}/>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
