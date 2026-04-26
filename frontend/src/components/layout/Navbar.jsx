import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [drop, setDrop]   = useState(false);
  const [mobOpen, setMob] = useState(false);

  const doLogout = () => { logout(); navigate('/'); setMob(false); };

  const links = user?.role === 'admin'
    ? [{ to:'/admin', l:'Overview' },{ to:'/admin/profiles', l:'Profiles' },{ to:'/admin/users', l:'Users' }]
    : user?.role === 'brother'
    ? [{ to:'/dashboard', l:'Home' },{ to:'/browse', l:'Browse' },{ to:'/interests', l:'Interests' },{ to:'/messages', l:'Messages' }]
    : [{ to:'/dashboard', l:'Home' },{ to:'/interests', l:'Interests' },{ to:'/messages', l:'Messages' }];

  return (
    <>
      <nav style={S.nav}>
        <div style={S.inner}>
          <Link to={user ? '/dashboard' : '/'} style={S.brand}>
            <span style={S.moon}>☽</span>
            <span style={S.name}>NikahLink</span>
          </Link>

          {user && <div style={S.links} className="nav-desktop">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                style={{ ...S.link, ...(pathname.startsWith(l.to) && l.to !== '/' ? S.linkActive : {}) }}>
                {l.l}
              </Link>
            ))}
          </div>}

          <div style={S.right}>
            {user ? (
              <>
                {user.role === 'brother' && user.subscriptionStatus !== 'active' && (
                  <Link to="/subscribe" className="btn btn-gold btn-sm" style={{ display:'none' }} id="sub-btn">Subscribe</Link>
                )}
                <button style={S.ham} onClick={() => setMob(m => !m)} aria-label="Menu">
                  <span style={{ ...S.bar, transform: mobOpen ? 'rotate(45deg) translate(5px,5px)':'none' }}/>
                  <span style={{ ...S.bar, opacity: mobOpen ? 0 : 1 }}/>
                  <span style={{ ...S.bar, transform: mobOpen ? 'rotate(-45deg) translate(5px,-5px)':'none' }}/>
                </button>
                <div style={S.avatar} onClick={() => setDrop(d => !d)} className="nav-desktop">
                  {user.email[0].toUpperCase()}
                </div>
                {drop && (
                  <div style={S.drop}>
                    <div style={S.dropEmail}>{user.email}</div>
                    <hr style={{ borderColor:'var(--border)', margin:'6px 0' }}/>
                    <Link to="/settings" style={S.dropItem} onClick={() => setDrop(false)}>Settings</Link>
                    <button style={{ ...S.dropItem, border:'none', background:'none', color:'var(--rose)', cursor:'pointer', width:'100%', textAlign:'left', fontFamily:'var(--fb)', fontSize:14 }} onClick={doLogout}>Logout</button>
                  </div>
                )}
              </>
            ) : (
              <div style={{ display:'flex', gap:10 }}>
                <Link to="/login" className="btn btn-ghost btn-sm">Sign In</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Join Free</Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {mobOpen && user && (
        <div style={S.mob}>
          {links.map(l => (
            <Link key={l.to} to={l.to} style={S.mobLink} onClick={() => setMob(false)}>{l.l}</Link>
          ))}
          {user.role === 'brother' && user.subscriptionStatus !== 'active' && (
            <Link to="/subscribe" style={{ ...S.mobLink, color:'var(--gold)', fontWeight:500 }} onClick={() => setMob(false)}>💎 Subscribe</Link>
          )}
          <hr style={{ borderColor:'var(--border)', margin:'6px 0' }}/>
          <Link to="/settings" style={S.mobLink} onClick={() => setMob(false)}>Settings</Link>
          <button style={{ ...S.mobLink, border:'none', background:'none', color:'var(--rose)', cursor:'pointer', width:'100%', textAlign:'left', fontFamily:'var(--fb)', fontSize:15 }} onClick={doLogout}>Logout</button>
        </div>
      )}

      <style>{`
        @media(min-width:641px){.nav-desktop{display:flex!important}}
        @media(max-width:640px){.nav-desktop{display:none!important}}
      `}</style>
    </>
  );
}

const S = {
  nav:   { background:'#fff', borderBottom:'1px solid var(--border)', position:'sticky', top:0, zIndex:200, boxShadow:'0 1px 8px rgba(15,12,7,.06)' },
  inner: { maxWidth:1100, margin:'0 auto', padding:'0 24px', height:64, display:'flex', alignItems:'center', gap:28 },
  brand: { display:'flex', alignItems:'center', gap:9, textDecoration:'none', flexShrink:0 },
  moon:  { fontSize:21, color:'var(--gold)' },
  name:  { fontFamily:'var(--fd)', fontSize:21, fontWeight:600, color:'var(--ink)' },
  links: { display:'flex', gap:4, flex:1 },
  link:  { padding:'6px 15px', borderRadius:40, fontSize:14, fontWeight:500, color:'var(--ink-m)', textDecoration:'none', transition:'all .15s' },
  linkActive: { background:'var(--teal-p)', color:'var(--teal)' },
  right: { marginLeft:'auto', display:'flex', alignItems:'center', gap:12, position:'relative' },
  avatar:{ width:36, height:36, borderRadius:'50%', background:'var(--teal)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, fontSize:15, cursor:'pointer' },
  drop:  { position:'absolute', top:44, right:0, background:'#fff', border:'1px solid var(--border)', borderRadius:'var(--r)', boxShadow:'var(--shadow-lg)', padding:8, minWidth:180, zIndex:300 },
  dropEmail: { fontSize:12, color:'var(--ink-m)', padding:'4px 8px', wordBreak:'break-all' },
  dropItem:  { display:'block', padding:'8px 10px', borderRadius:6, fontSize:14, color:'var(--ink)', textDecoration:'none' },
  ham:   { background:'none', border:'none', cursor:'pointer', padding:8, display:'flex', flexDirection:'column', gap:5, borderRadius:6 },
  bar:   { display:'block', width:22, height:2, background:'var(--ink)', borderRadius:2, transition:'all .2s' },
  mob:   { position:'fixed', top:64, left:0, right:0, background:'#fff', borderBottom:'1px solid var(--border)', boxShadow:'var(--shadow-lg)', zIndex:199, padding:'10px 16px 18px', display:'flex', flexDirection:'column', gap:2 },
  mobLink: { padding:'12px 14px', borderRadius:10, fontSize:15, color:'var(--ink)', textDecoration:'none', display:'block' },
};
