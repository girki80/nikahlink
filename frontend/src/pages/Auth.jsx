// Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm] = useState({ email:'', password:'' });
  const [err,  setErr]  = useState('');
  const [busy, setBusy] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setErr(''); setBusy(true);
    try {
      const u = await login(form.email, form.password);
      navigate(u.role === 'admin' ? '/admin' : '/dashboard');
    } catch(ex) { setErr(ex.message); }
    finally { setBusy(false); }
  };

  return (
    <div style={aS.page}>
      <div className="card" style={aS.box}>
        <Link to="/" style={aS.brand}>☽ NikahLink</Link>
        <h2 style={{ textAlign:'center', marginBottom:6 }}>Welcome back</h2>
        <p style={aS.sub}>Sign in to your account</p>
        {err && <div className="alert alert-error">{err}</div>}
        <form onSubmit={submit} style={aS.form}>
          <div className="form-group"><label>Email</label><input type="email" value={form.email} onChange={set('email')} required placeholder="you@email.com"/></div>
          <div className="form-group"><label>Password</label><input type="password" value={form.password} onChange={set('password')} required placeholder="••••••••"/></div>
          <button type="submit" className="btn btn-primary btn-full" style={{ padding:'13px' }} disabled={busy}>{busy ? 'Signing in…' : 'Sign In'}</button>
        </form>
        <div className="divider-text">new here?</div>
        <Link to="/register" className="btn btn-ghost btn-full">Create Account</Link>
      </div>
    </div>
  );
}

// Register.jsx
export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('brother');
  const [form, setForm] = useState({ email:'', password:'', confirm:'' });
  const [err,  setErr]  = useState('');
  const [busy, setBusy] = useState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    if (form.password !== form.confirm) return setErr('Passwords do not match');
    if (form.password.length < 8)       return setErr('Password must be at least 8 characters');
    setErr(''); setBusy(true);
    try { await register(form.email, form.password, role); navigate('/profile/build'); }
    catch(ex) { setErr(ex.message); }
    finally { setBusy(false); }
  };

  return (
    <div style={aS.page}>
      <div className="card" style={aS.box}>
        <Link to="/" style={aS.brand}>☽ NikahLink</Link>
        <h2 style={{ textAlign:'center', marginBottom:20 }}>Create your account</h2>

        <div style={aS.roleRow}>
          {['brother','sister'].map(r => (
            <button key={r} type="button" onClick={() => setRole(r)}
              style={{ ...aS.roleBtn, ...(role===r ? aS.roleBtnA : {}) }}>
              {r === 'brother' ? '👨 I am a Brother' : '👩 I am a Sister'}
            </button>
          ))}
        </div>
        <div className="alert alert-info" style={{ marginBottom:16 }}>
          {role === 'brother' ? 'Build your profile first, then subscribe to browse sisters.' : 'Create your profile to be found by subscribed brothers.'}
        </div>

        {err && <div className="alert alert-error">{err}</div>}
        <form onSubmit={submit} style={aS.form}>
          <div className="form-group"><label>Email</label><input type="email" value={form.email} onChange={set('email')} required placeholder="you@email.com"/></div>
          <div className="form-group"><label>Password</label><input type="password" value={form.password} onChange={set('password')} required placeholder="Min 8 characters"/></div>
          <div className="form-group"><label>Confirm password</label><input type="password" value={form.confirm} onChange={set('confirm')} required placeholder="Repeat password"/></div>
          <button type="submit" className="btn btn-primary btn-full" style={{ padding:'13px' }} disabled={busy}>{busy ? 'Creating account…' : 'Create Account'}</button>
        </form>
        <div className="divider-text">already have an account?</div>
        <Link to="/login" className="btn btn-ghost btn-full">Sign In</Link>
      </div>
    </div>
  );
}

const aS = {
  page:   { minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:20, background:'var(--cream-d)' },
  box:    { width:'100%', maxWidth:440, padding:40 },
  brand:  { display:'block', fontFamily:'var(--fd)', fontSize:22, fontWeight:600, color:'var(--ink)', textDecoration:'none', textAlign:'center', marginBottom:28 },
  sub:    { textAlign:'center', color:'var(--ink-m)', fontSize:14, marginBottom:24 },
  form:   { display:'flex', flexDirection:'column', gap:16 },
  roleRow:{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:14 },
  roleBtn:{ padding:'12px 8px', borderRadius:'var(--r)', border:'1.5px solid var(--border)', background:'#fff', cursor:'pointer', fontSize:14, fontFamily:'var(--fb)', fontWeight:500, transition:'all .15s' },
  roleBtnA:{ border:'1.5px solid var(--teal)', background:'var(--teal-p)', color:'var(--teal)' },
};

export default Login;
