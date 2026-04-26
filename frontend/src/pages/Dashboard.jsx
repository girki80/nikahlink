import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { profileApi, interestApi, notifApi } from '../lib/api.js';
import Navbar from '../components/layout/Navbar.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [profile,   setProfile]   = useState(null);
  const [interests, setInterests] = useState([]);
  const [notifs,    setNotifs]    = useState([]);

  useEffect(() => {
    profileApi.me().then(setProfile).catch(() => {});
    interestApi.list(user?.role === 'brother' ? 'sent' : 'received').then(setInterests).catch(() => {});
    notifApi.list().then(setNotifs).catch(() => {});
  }, [user]);

  const isBro  = user?.role === 'brother';
  const unread = notifs.filter(n => !n.isRead).length;
  const statusColor = { approved:'var(--teal)', pending:'var(--gold)', rejected:'var(--rose)' };

  return (
    <div>
      <Navbar />
      <div className="wrap" style={{ padding:'40px 24px' }}>
        <h1 style={{ marginBottom:6 }}>As-salamu alaykum 👋</h1>
        <p style={{ color:'var(--ink-m)', marginBottom:28 }}>{user?.email}</p>

        {/* Alerts */}
        {!user?.profileComplete && (
          <div className="alert alert-info">📝 Profile not complete. <Link to="/profile/build" style={{ fontWeight:600 }}>Build it now →</Link></div>
        )}
        {isBro && user?.profileComplete && user?.subscriptionStatus !== 'active' && (
          <div className="alert alert-info">🔐 Subscribe to browse sister profiles. <Link to="/subscribe" style={{ fontWeight:600 }}>View plans →</Link></div>
        )}
        {profile?.approvalStatus === 'pending' && (
          <div className="alert alert-info">⏳ Profile pending admin review.</div>
        )}
        {profile?.approvalStatus === 'rejected' && (
          <div className="alert alert-error">❌ Profile rejected: {profile.rejectionReason}. <Link to="/profile/build" style={{ fontWeight:600 }}>Update →</Link></div>
        )}

        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(170px,1fr))', gap:16, marginBottom:28 }}>
          {[
            { label:'Profile Status', value: profile?.approvalStatus || 'Not created', color: statusColor[profile?.approvalStatus] || 'var(--ink-m)' },
            isBro && { label:'Subscription', value: user?.subscriptionStatus === 'active' ? 'Active ✓' : 'Inactive', color: user?.subscriptionStatus === 'active' ? 'var(--teal)' : 'var(--rose)' },
            { label: isBro ? 'Interests Sent' : 'Interests Received', value: interests.length },
            { label:'Unread Notifications', value: unread },
          ].filter(Boolean).map(st => (
            <div key={st.label} className="card" style={{ textAlign:'center', padding:18 }}>
              <div style={{ fontFamily:'var(--fd)', fontSize:28, fontWeight:600, color: st.color || 'var(--ink)', marginBottom:4 }}>{st.value}</div>
              <div style={{ fontSize:12, color:'var(--ink-m)' }}>{st.label}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="card" style={{ marginBottom:20 }}>
          <h3 style={{ marginBottom:18 }}>Quick Actions</h3>
          <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
            <Link to="/profile/build" className="btn btn-outline btn-sm">✏️ {user?.profileComplete ? 'Edit Profile' : 'Build Profile'}</Link>
            {isBro && user?.subscriptionStatus === 'active' && <Link to="/browse" className="btn btn-primary btn-sm">🔍 Browse Profiles</Link>}
            {isBro && user?.subscriptionStatus !== 'active' && <Link to="/subscribe" className="btn btn-gold btn-sm">💎 Subscribe Now</Link>}
            <Link to="/interests" className="btn btn-outline btn-sm">💌 {isBro ? 'My Interests' : 'Interest Requests'}</Link>
          </div>
        </div>

        {/* Notifications */}
        {notifs.length > 0 && (
          <div className="card">
            <h3 style={{ marginBottom:16 }}>Recent Notifications</h3>
            {notifs.slice(0,5).map(n => (
              <div key={n.id} style={{ padding:'10px 0', borderBottom:'1px solid var(--border)', display:'flex', gap:12, alignItems:'flex-start' }}>
                <div style={{ width:8, height:8, borderRadius:'50%', background: n.isRead ? 'var(--border)' : 'var(--teal)', marginTop:6, flexShrink:0 }}/>
                <div>
                  <div style={{ fontWeight:500, fontSize:14 }}>{n.title}</div>
                  <div style={{ fontSize:13, color:'var(--ink-m)' }}>{n.body}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
