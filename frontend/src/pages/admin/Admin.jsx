import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { adminApi } from '../../lib/api.js';
import Navbar from '../../components/layout/Navbar.jsx';

function AdminWrap({ children, title }) {
  const { pathname } = useLocation();
  return (
    <div>
      <Navbar />
      <div className="wrap" style={{ padding:'32px 24px' }}>
        <div style={{ display:'flex', gap:10, marginBottom:26, flexWrap:'wrap' }}>
          {[['📊 Overview','/admin'],['👤 Profiles','/admin/profiles'],['👥 Users','/admin/users']].map(([l,to])=>(
            <Link key={to} to={to} className={`btn btn-sm ${pathname===to ? 'btn-primary' : 'btn-ghost'}`}>{l}</Link>
          ))}
        </div>
        <h1 style={{ marginBottom:24 }}>{title}</h1>
        {children}
      </div>
    </div>
  );
}

// ── Overview ─────────────────────────────────────────────────
export function AdminDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(()=>{ adminApi.stats().then(setStats).catch(()=>{}); },[]);
  const tiles = stats ? [
    ['Total Users',          stats.users,              'var(--teal)'],
    ['Profiles',             stats.profiles,           'var(--gold)'],
    ['Active Subscriptions', stats.activeSubscriptions,'var(--teal)'],
    ['Interests Sent',       stats.interests,          'var(--ink-m)'],
    ['Pending Profiles',     stats.pendingProfiles,    'var(--gold)'],
  ] : [];
  return (
    <AdminWrap title="Admin Overview">
      {!stats ? <div className="center"><div className="spinner"/></div> : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(170px,1fr))', gap:16 }}>
          {tiles.map(([l,v,c])=>(
            <div key={l} className="card" style={{ textAlign:'center', padding:20 }}>
              <div style={{ fontFamily:'var(--fd)', fontSize:36, fontWeight:600, color:c, lineHeight:1, marginBottom:6 }}>{v}</div>
              <div style={{ fontSize:12, color:'var(--ink-m)' }}>{l}</div>
            </div>
          ))}
        </div>
      )}
    </AdminWrap>
  );
}

// ── Profiles (approve, reject, edit) ─────────────────────────
export function AdminProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [filter,   setFilter]   = useState('pending');
  const [editing,  setEditing]  = useState(null);
  const [rejectId, setRejectId] = useState(null);
  const [reason,   setReason]   = useState('');
  const [editForm, setEditForm] = useState({});

  const load = () => {
    setLoading(true);
    adminApi.allProfiles(filter).then(setProfiles).catch(()=>{}).finally(()=>setLoading(false));
  };
  useEffect(()=>{ load(); },[filter]);

  const approve = async id => {
    await adminApi.approveProfile(id); load();
  };
  const reject = async id => {
    if (!reason.trim()) return;
    await adminApi.rejectProfile(id, reason); setRejectId(null); setReason(''); load();
  };
  const startEdit = p => { setEditing(p.id); setEditForm({ displayName:p.displayName, city:p.city, country:p.country, aboutMe:p.aboutMe, whatISeek:p.whatISeek, sect:p.sect, occupation:p.occupation }); };
  const saveEdit = async id => {
    await adminApi.editProfile(id, editForm); setEditing(null); load();
  };

  const statusColor = { approved:'badge-teal', pending:'badge-gold', rejected:'badge-rose' };

  return (
    <AdminWrap title="Profile Management">
      {/* Filter tabs */}
      <div style={{ display:'flex', gap:8, marginBottom:20 }}>
        {['pending','approved','rejected'].map(f=>(
          <button key={f} className={`btn btn-sm ${filter===f?'btn-primary':'btn-ghost'}`} onClick={()=>setFilter(f)}>
            {f.charAt(0).toUpperCase()+f.slice(1)}
          </button>
        ))}
      </div>

      {loading ? <div className="center"><div className="spinner"/></div> :
       profiles.length===0 ? <div className="card" style={{ textAlign:'center', padding:40, color:'var(--ink-m)' }}>🎉 No {filter} profiles.</div> :
       <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        {profiles.map(p=>(
          <div key={p.id} className="card">
            {editing===p.id ? (
              // ── Edit form ──
              <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                <h3 style={{ marginBottom:4 }}>Editing: {p.displayName}</h3>
                <div className="form-row">
                  <div className="form-group"><label>Display Name</label><input value={editForm.displayName} onChange={e=>setEditForm(f=>({...f,displayName:e.target.value}))}/></div>
                  <div className="form-group"><label>City</label><input value={editForm.city||''} onChange={e=>setEditForm(f=>({...f,city:e.target.value}))}/></div>
                </div>
                <div className="form-group"><label>Sect</label><input value={editForm.sect||''} onChange={e=>setEditForm(f=>({...f,sect:e.target.value}))}/></div>
                <div className="form-group"><label>Occupation</label><input value={editForm.occupation||''} onChange={e=>setEditForm(f=>({...f,occupation:e.target.value}))}/></div>
                <div className="form-group"><label>About Me</label><textarea rows={4} value={editForm.aboutMe||''} onChange={e=>setEditForm(f=>({...f,aboutMe:e.target.value}))}/></div>
                <div style={{ display:'flex', gap:8 }}>
                  <button className="btn btn-primary btn-sm" onClick={()=>saveEdit(p.id)}>Save Changes</button>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setEditing(null)}>Cancel</button>
                </div>
              </div>
            ) : (
              // ── Normal view ──
              <>
                <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
                  <div>
                    <div style={{ fontWeight:600, fontSize:15, marginBottom:3 }}>{p.displayName}</div>
                    <div style={{ fontSize:13, color:'var(--ink-m)', marginBottom:6 }}>{p.user?.email} · {p.gender} · {p.age} yrs · {p.city}, {p.country}</div>
                    <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                      <span className={`badge ${statusColor[p.approvalStatus]||'badge-muted'}`}>{p.approvalStatus}</span>
                      {p.sect && <span className="badge badge-muted">{p.sect}</span>}
                    </div>
                  </div>
                  <div style={{ display:'flex', gap:6, flexWrap:'wrap', alignItems:'flex-start' }}>
                    {p.approvalStatus==='pending' && <>
                      <button className="btn btn-primary btn-sm" onClick={()=>approve(p.id)}>✓ Approve</button>
                      <button className="btn btn-danger btn-sm"  onClick={()=>setRejectId(p.id)}>✗ Reject</button>
                    </>}
                    {p.approvalStatus==='rejected' && <button className="btn btn-outline btn-sm" onClick={()=>approve(p.id)}>↩ Re-approve</button>}
                    <button className="btn btn-ghost btn-sm" onClick={()=>startEdit(p)}>✏️ Edit</button>
                  </div>
                </div>
                {p.aboutMe && <p style={{ fontSize:13, color:'var(--ink-s)', marginTop:10, fontStyle:'italic', borderLeft:'3px solid var(--border)', paddingLeft:12 }}>"{p.aboutMe.slice(0,180)}{p.aboutMe.length>180?'…':''}"</p>}
                {p.rejectionReason && <div className="alert alert-error" style={{ marginTop:10, padding:'8px 12px' }}>Rejection reason: {p.rejectionReason}</div>}
                {rejectId===p.id && (
                  <div style={{ display:'flex', gap:8, marginTop:12 }}>
                    <input value={reason} onChange={e=>setReason(e.target.value)} placeholder="Rejection reason…" style={{ flex:1, padding:'8px 12px', border:'1.5px solid var(--border)', borderRadius:'var(--r)', fontFamily:'var(--fb)', fontSize:14, outline:'none' }}/>
                    <button className="btn btn-danger btn-sm" onClick={()=>reject(p.id)}>Confirm</button>
                    <button className="btn btn-ghost btn-sm" onClick={()=>{setRejectId(null);setReason('');}}>Cancel</button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
       </div>
      }
    </AdminWrap>
  );
}

// ── Users ─────────────────────────────────────────────────────
export function AdminUsers() {
  const [users,   setUsers]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ role:'', suspended:'' });

  const load = () => {
    setLoading(true);
    const p = Object.fromEntries(Object.entries(filters).filter(([,v])=>v));
    adminApi.users(p).then(setUsers).catch(()=>{}).finally(()=>setLoading(false));
  };
  useEffect(()=>{ load(); },[filters]);

  const suspend   = async (id) => { const r = prompt('Reason for suspension:'); if (!r) return; await adminApi.suspend(id,r); load(); };
  const unsuspend = async (id) => { await adminApi.unsuspend(id); load(); };

  return (
    <AdminWrap title="User Management">
      <div style={{ display:'flex', gap:10, marginBottom:18, flexWrap:'wrap' }}>
        <select value={filters.role} onChange={e=>setFilters(f=>({...f,role:e.target.value}))} style={{ padding:'8px 12px', border:'1.5px solid var(--border)', borderRadius:'var(--r)', fontFamily:'var(--fb)', fontSize:14, background:'#fff' }}>
          <option value="">All roles</option>
          <option value="brother">Brothers</option>
          <option value="sister">Sisters</option>
          <option value="admin">Admins</option>
        </select>
        <select value={filters.suspended} onChange={e=>setFilters(f=>({...f,suspended:e.target.value}))} style={{ padding:'8px 12px', border:'1.5px solid var(--border)', borderRadius:'var(--r)', fontFamily:'var(--fb)', fontSize:14, background:'#fff' }}>
          <option value="">All statuses</option>
          <option value="false">Active</option>
          <option value="true">Suspended</option>
        </select>
      </div>

      {loading ? <div className="center"><div className="spinner"/></div> : (
        <div style={{ overflowX:'auto', borderRadius:'var(--r-lg)', boxShadow:'var(--shadow)' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', background:'#fff', minWidth:680 }}>
            <thead>
              <tr style={{ background:'var(--cream-d)', fontSize:12, textTransform:'uppercase', letterSpacing:.5, color:'var(--ink-m)' }}>
                {['Email','Role','Profile','Subscription','Status','Joined','Actions'].map(h=>(
                  <th key={h} style={{ padding:'12px 16px', textAlign:'left', whiteSpace:'nowrap', fontWeight:500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u=>(
                <tr key={u.id} style={{ borderTop:'1px solid var(--border)' }}>
                  <td style={{ padding:'12px 16px', fontSize:13 }}>{u.email}</td>
                  <td style={{ padding:'12px 16px' }}><span className={`badge ${u.role==='admin'?'badge-rose':u.role==='sister'?'badge-gold':'badge-teal'}`}>{u.role}</span></td>
                  <td style={{ padding:'12px 16px', fontSize:13 }}>{u.profile?.displayName||'—'}</td>
                  <td style={{ padding:'12px 16px' }}><span className={`badge ${u.subscriptionStatus==='active'?'badge-teal':'badge-muted'}`}>{u.subscriptionStatus}</span></td>
                  <td style={{ padding:'12px 16px' }}><span className={`badge ${u.isSuspended?'badge-rose':'badge-teal'}`}>{u.isSuspended?'Suspended':'Active'}</span></td>
                  <td style={{ padding:'12px 16px', fontSize:12, color:'var(--ink-m)' }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td style={{ padding:'12px 16px' }}>
                    {u.isSuspended
                      ? <button className="btn btn-sm btn-outline" onClick={()=>unsuspend(u.id)}>Unsuspend</button>
                      : <button className="btn btn-sm btn-danger" onClick={()=>suspend(u.id)}>Suspend</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminWrap>
  );
}

export default AdminDashboard;
