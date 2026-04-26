import { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { profileApi, matchApi, interestApi, subApi } from '../lib/api.js';
import Navbar from '../components/layout/Navbar.jsx';

/* ═══════════════════════════════════════════════
   BUILD PROFILE
═══════════════════════════════════════════════ */
const STEPS = ['Personal','Deen','Background','About','Wali'];

export function BuildProfile() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [err,  setErr]  = useState('');
  const [busy, setBusy] = useState(false);
  const isSis = user?.role === 'sister';

  const [form, setForm] = useState({
    displayName:'', age:'', gender: isSis ? 'female' : 'male',
    city:'', country:'Nigeria', nationality:'Nigerian', tribe:'',
    sect:'', salahFrequency:'', hijabStatus:'', beardStatus:'',
    maritalStatus:'never_married', numberOfChildren:0,
    openToPolygamy:false, openToRelocation:false,
    educationLevel:'', occupation:'',
    aboutMe:'', whatISeek:'',
    waliName:'', waliRelationship:'', waliPhone:'', waliEmail:'',
  });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.type==='checkbox' ? e.target.checked : e.target.value }));

  const submit = async () => {
    setErr(''); setBusy(true);
    try {
      await profileApi.create({ ...form, age: parseInt(form.age)||0 });
      await refreshUser();
      navigate('/dashboard');
    } catch(ex) { setErr(ex.message); }
    finally { setBusy(false); }
  };

  const sects = ["Sunni (General)","Sunni - Maliki","Sunni - Hanafi","Sunni - Shafi'i","Sunni - Hanbali","Salafi","Other"];
  const waliRels = ['Father','Brother','Uncle','Grandfather','Trusted Scholar','Other'];

  return (
    <div>
      <Navbar />
      <div className="wrap" style={{ maxWidth:680, padding:'40px 24px' }}>
        <h1 style={{ marginBottom:6 }}>Build Your Profile</h1>
        <p style={{ color:'var(--ink-m)', marginBottom:22 }}>Step {step+1} of {STEPS.length} — {STEPS[step]}</p>
        <div style={{ display:'flex', gap:6, marginBottom:28 }}>
          {STEPS.map((_,i) => <div key={i} style={{ flex:1, height:4, borderRadius:2, background: i<=step ? 'var(--teal)' : 'var(--border)', transition:'background .3s' }}/>)}
        </div>

        <div className="card">
          {err && <div className="alert alert-error">{err}</div>}

          {step===0 && <div style={fS}>
            <h3 style={{ marginBottom:14 }}>Personal Information</h3>
            <div className="form-group"><label>Display Name *</label><input value={form.displayName} onChange={set('displayName')} required placeholder="e.g. Abdullahi M."/></div>
            <div className="form-row">
              <div className="form-group"><label>Age *</label><input type="number" min="18" max="80" value={form.age} onChange={set('age')} required/></div>
              <div className="form-group"><label>Marital Status</label>
                <select value={form.maritalStatus} onChange={set('maritalStatus')}>
                  <option value="never_married">Never Married</option>
                  <option value="divorced">Divorced</option>
                  <option value="widowed">Widowed</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>City</label><input value={form.city} onChange={set('city')} placeholder="e.g. Lagos"/></div>
              <div className="form-group"><label>Country</label>
                <select value={form.country} onChange={set('country')}>
                  {['Nigeria','Ghana','UK','USA','Canada','Other'].map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>}

          {step===1 && <div style={fS}>
            <h3 style={{ marginBottom:14 }}>Deen & Islamic Practice</h3>
            <div className="form-group"><label>Sect / Madhab</label>
              <select value={form.sect} onChange={set('sect')}>
                <option value="">Prefer not to specify</option>
                {sects.map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Salah Frequency</label>
              <select value={form.salahFrequency} onChange={set('salahFrequency')}>
                <option value="">Select</option>
                {['All 5 daily prayers','Most prayers','Sometimes','Working on it'].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
            {isSis && <div className="form-group"><label>Hijab</label>
              <select value={form.hijabStatus} onChange={set('hijabStatus')}>
                <option value="">Select</option>
                {['Full niqab','Hijab with abaya','Hijab (regular)','Trying to wear hijab','Does not wear'].map(h=><option key={h}>{h}</option>)}
              </select>
            </div>}
            {!isSis && <div className="form-group"><label>Beard</label>
              <select value={form.beardStatus} onChange={set('beardStatus')}>
                <option value="">Select</option>
                {['Full beard (sunnah length)','Trimmed beard','Light stubble','Clean shaven'].map(b=><option key={b}>{b}</option>)}
              </select>
            </div>}
            <label style={{ display:'flex', gap:10, alignItems:'center', fontSize:14, cursor:'pointer' }}>
              <input type="checkbox" checked={form.openToPolygamy} onChange={set('openToPolygamy')}/>
              {isSis ? 'Open to being a co-wife (polygamous marriage)' : 'Open to polygamy'}
            </label>
          </div>}

          {step===2 && <div style={fS}>
            <h3 style={{ marginBottom:14 }}>Background & Education</h3>
            <div className="form-row">
              <div className="form-group"><label>Nationality</label><input value={form.nationality} onChange={set('nationality')}/></div>
              <div className="form-group"><label>Tribe / Ethnicity</label><input value={form.tribe} onChange={set('tribe')} placeholder="e.g. Hausa, Yoruba…"/></div>
            </div>
            <div className="form-group"><label>Education Level</label>
              <select value={form.educationLevel} onChange={set('educationLevel')}>
                <option value="">Select</option>
                {["PhD / Doctorate","Masters Degree","Bachelors Degree","HND / OND","SSCE","Other"].map(e=><option key={e}>{e}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Occupation</label><input value={form.occupation} onChange={set('occupation')} placeholder="e.g. Engineer, Doctor…"/></div>
            <label style={{ display:'flex', gap:10, alignItems:'center', fontSize:14, cursor:'pointer' }}>
              <input type="checkbox" checked={form.openToRelocation} onChange={set('openToRelocation')}/>
              Open to relocating after marriage
            </label>
          </div>}

          {step===3 && <div style={fS}>
            <h3 style={{ marginBottom:14 }}>About You</h3>
            <div className="form-group">
              <label>About Me *</label>
              <textarea value={form.aboutMe} onChange={set('aboutMe')} rows={5} required placeholder="Describe yourself, your character, and your goals in life…"/>
            </div>
            <div className="form-group">
              <label>What I'm Looking For</label>
              <textarea value={form.whatISeek} onChange={set('whatISeek')} rows={4} placeholder="Describe the qualities you seek in a spouse…"/>
            </div>
          </div>}

          {step===4 && <div style={fS}>
            <h3 style={{ marginBottom:10 }}>Wali (Guardian) Details</h3>
            <div className="alert alert-info">Your wali contact is only shared after you accept an interest. It is never publicly visible.</div>
            <div className="form-group"><label>Wali Name{isSis && ' *'}</label><input value={form.waliName} onChange={set('waliName')} placeholder="e.g. Malam Ibrahim Usman" required={isSis}/></div>
            <div className="form-group"><label>Relationship to You</label>
              <select value={form.waliRelationship} onChange={set('waliRelationship')}>
                <option value="">Select</option>
                {waliRels.map(r=><option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Wali Phone</label><input type="tel" value={form.waliPhone} onChange={set('waliPhone')} placeholder="+234 800 0000 000"/></div>
              <div className="form-group"><label>Wali Email</label><input type="email" value={form.waliEmail} onChange={set('waliEmail')}/></div>
            </div>
            <div className="alert alert-success">✅ After submitting, admin will review and notify you when approved.</div>
          </div>}

          <div style={{ display:'flex', justifyContent:'space-between', marginTop:24, paddingTop:18, borderTop:'1px solid var(--border)' }}>
            {step>0 ? <button className="btn btn-ghost btn-sm" onClick={()=>setStep(s=>s-1)}>← Back</button> : <span/>}
            {step<STEPS.length-1
              ? <button className="btn btn-primary" onClick={()=>setStep(s=>s+1)}>Next →</button>
              : <button className="btn btn-gold" onClick={submit} disabled={busy}>{busy?'Submitting…':'Submit Profile'}</button>
            }
          </div>
        </div>
      </div>
    </div>
  );
}
const fS = { display:'flex', flexDirection:'column', gap:16 };

/* ═══════════════════════════════════════════════
   BROWSE
═══════════════════════════════════════════════ */
export function Browse() {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState([]);
  const [total,    setTotal]    = useState(0);
  const [loading,  setLoading]  = useState(true);
  const [filters,  setFilters]  = useState({ ageMin:'', ageMax:'', sect:'', tribe:'', maritalStatus:'' });

  const load = async (f=filters) => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(f).filter(([,v])=>v));
      const d = await matchApi.browse(params);
      setProfiles(d.profiles||[]);
      setTotal(d.pagination?.total||0);
    } catch {}
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);
  const setF = k => e => setFilters(f=>({...f,[k]:e.target.value}));

  return (
    <div>
      <Navbar />
      <div className="wrap" style={{ padding:'36px 24px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20, flexWrap:'wrap', gap:10 }}>
          <h1>Browse Profiles</h1>
          <span style={{ fontSize:14, color:'var(--ink-m)' }}>{total} sisters found</span>
        </div>

        <form onSubmit={e=>{e.preventDefault();load();}}
          style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(148px,1fr))', gap:12, background:'#fff', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:18, marginBottom:26 }}>
          <div className="form-group"><label>Min Age</label><input type="number" min="18" max="80" value={filters.ageMin} onChange={setF('ageMin')} placeholder="18"/></div>
          <div className="form-group"><label>Max Age</label><input type="number" min="18" max="80" value={filters.ageMax} onChange={setF('ageMax')} placeholder="45"/></div>
          <div className="form-group"><label>Sect</label>
            <select value={filters.sect} onChange={setF('sect')}>
              <option value="">Any</option>
              {["Sunni (General)","Sunni - Maliki","Sunni - Hanafi","Sunni - Shafi'i","Salafi"].map(s=><option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group"><label>Tribe</label><input value={filters.tribe} onChange={setF('tribe')} placeholder="Any"/></div>
          <div className="form-group"><label>Marital Status</label>
            <select value={filters.maritalStatus} onChange={setF('maritalStatus')}>
              <option value="">Any</option>
              <option value="never_married">Never Married</option>
              <option value="divorced">Divorced</option>
              <option value="widowed">Widowed</option>
            </select>
          </div>
          <div style={{ display:'flex', gap:8, alignItems:'flex-end' }}>
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={()=>{const f={ageMin:'',ageMax:'',sect:'',tribe:'',maritalStatus:''};setFilters(f);load(f);}}>Clear</button>
          </div>
        </form>

        {loading
          ? <div className="center"><div className="spinner"/></div>
          : profiles.length===0
          ? <div style={{ textAlign:'center', padding:60, color:'var(--ink-m)' }}>No profiles match your filters. Try broadening your search.</div>
          : <div className="profiles-grid">
              {profiles.map(p=>(
                <div key={p.id} className="pcard" onClick={()=>navigate(`/profile/${p.id}`)}>
                  <div className="pcard-photo">🧕</div>
                  <div className="pcard-body">
                    <div className="pcard-name">{p.displayName}</div>
                    <div className="pcard-meta">{p.age} yrs · {p.city||p.country}</div>
                    <div className="pcard-tags">
                      {p.sect && <span className="badge badge-teal" style={{ fontSize:11 }}>{p.sect.split(' ')[0]}</span>}
                      {p.maritalStatus && <span className="badge badge-muted" style={{ fontSize:11 }}>{p.maritalStatus.replace('_',' ')}</span>}
                      {p.educationLevel && <span className="badge badge-gold" style={{ fontSize:11 }}>{p.educationLevel.split(' ')[0]}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
        }
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PROFILE VIEW
═══════════════════════════════════════════════ */
export function ProfileView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg,     setMsg]     = useState('');
  const [err,     setErr]     = useState('');
  const [text,    setText]    = useState('');
  const [sending, setSending] = useState(false);

  useEffect(()=>{
    profileApi.getById(id).then(setProfile).catch(()=>navigate('/browse')).finally(()=>setLoading(false));
  },[id]);

  const sendInterest = async () => {
    setSending(true); setErr(''); setMsg('');
    try {
      await interestApi.send({ receiverId: profile.userId, message: text });
      setMsg('Interest sent! JazakAllahu khayran.');
    } catch(ex) { setErr(ex.message); }
    finally { setSending(false); }
  };

  if (loading) return <div><Navbar/><div className="center"><div className="spinner"/></div></div>;
  if (!profile) return null;

  const fields = [
    ['Age', profile.age],
    ['Location', [profile.city,profile.country].filter(Boolean).join(', ')],
    ['Nationality', profile.nationality],
    ['Tribe', profile.tribe],
    ['Sect', profile.sect],
    ['Salah', profile.salahFrequency],
    ['Hijab', profile.hijabStatus],
    ['Marital Status', profile.maritalStatus?.replace('_',' ')],
    ['Education', profile.educationLevel],
    ['Occupation', profile.occupation],
    ['Relocate', profile.openToRelocation ? 'Open to relocation' : 'Not open'],
    ['Polygamy', profile.openToPolygamy ? 'Open' : 'Not open'],
  ].filter(([,v])=>v);

  return (
    <div>
      <Navbar/>
      <div className="wrap" style={{ maxWidth:740, padding:'40px 24px' }}>
        <button className="btn btn-ghost btn-sm" style={{ marginBottom:20 }} onClick={()=>navigate(-1)}>← Back</button>

        <div className="card" style={{ display:'flex', gap:28, flexWrap:'wrap', marginBottom:18 }}>
          <div style={{ width:140, height:180, borderRadius:'var(--r)', background:'var(--cream-d)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:56, flexShrink:0 }}>🧕</div>
          <div style={{ flex:1 }}>
            <h2 style={{ marginBottom:6 }}>{profile.displayName}</h2>
            <p style={{ color:'var(--ink-m)', marginBottom:14 }}>{profile.age} years · {profile.city}, {profile.country}</p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:7 }}>
              {profile.sect && <span className="badge badge-teal">{profile.sect}</span>}
              {profile.hijabStatus && <span className="badge badge-gold">{profile.hijabStatus}</span>}
              {profile.educationLevel && <span className="badge badge-muted">{profile.educationLevel}</span>}
            </div>
          </div>
        </div>

        {profile.aboutMe && (
          <div className="card" style={{ marginBottom:16 }}>
            <h3 style={{ marginBottom:10 }}>About Her</h3>
            <p style={{ color:'var(--ink-s)', lineHeight:1.85, fontWeight:300 }}>{profile.aboutMe}</p>
          </div>
        )}
        {profile.whatISeek && (
          <div className="card" style={{ marginBottom:16 }}>
            <h3 style={{ marginBottom:10 }}>What She's Looking For</h3>
            <p style={{ color:'var(--ink-s)', lineHeight:1.85, fontWeight:300 }}>{profile.whatISeek}</p>
          </div>
        )}

        <div className="card" style={{ marginBottom:16 }}>
          <h3 style={{ marginBottom:14 }}>Profile Details</h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))', gap:10 }}>
            {fields.map(([l,v])=>(
              <div key={l} style={{ padding:'10px 13px', background:'var(--cream)', borderRadius:'var(--r)', border:'1px solid var(--border)' }}>
                <div style={{ fontSize:11, color:'var(--ink-m)', textTransform:'uppercase', letterSpacing:.5, marginBottom:3 }}>{l}</div>
                <div style={{ fontSize:14, fontWeight:500 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Wali contact — only visible after interest is accepted */}
        {profile.waliName && (
          <div className="card" style={{ marginBottom:16, border:'1px solid var(--gold)', background:'var(--gold-p)' }}>
            <h3 style={{ marginBottom:10, color:'var(--gold)' }}>🌙 Wali Contact</h3>
            <p style={{ marginBottom:4 }}><strong>Name:</strong> {profile.waliName} ({profile.waliRelationship})</p>
            {profile.waliPhone && <p style={{ marginBottom:4 }}><strong>Phone:</strong> {profile.waliPhone}</p>}
            {profile.waliEmail && <p><strong>Email:</strong> {profile.waliEmail}</p>}
            <p style={{ fontSize:13, color:'var(--ink-m)', marginTop:10 }}>Please contact the wali through proper Islamic channels. May Allah bless your journey.</p>
          </div>
        )}

        {!profile.waliName && (
          <div className="card">
            <h3 style={{ marginBottom:8 }}>Express Interest</h3>
            <p style={{ color:'var(--ink-m)', fontSize:14, marginBottom:16 }}>Send a respectful interest request. Her wali contact is shared only if she accepts.</p>
            {msg && <div className="alert alert-success">{msg}</div>}
            {err && <div className="alert alert-error">{err}</div>}
            {!msg && <>
              <div className="form-group" style={{ marginBottom:14 }}>
                <label>Brief message (optional)</label>
                <textarea value={text} onChange={e=>setText(e.target.value)} rows={3}
                  placeholder="As-salamu alaykum. I am interested in getting to know you for the purpose of marriage…"/>
              </div>
              <button className="btn btn-primary" onClick={sendInterest} disabled={sending}>
                {sending ? 'Sending…' : '💌 Send Interest'}
              </button>
            </>}
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   INTERESTS
═══════════════════════════════════════════════ */
export function Interests() {
  const { user } = useAuth();
  const isSis = user?.role === 'sister';
  const [interests, setInterests] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [tab, setTab] = useState(isSis ? 'received' : 'sent');

  const load = () => {
    setLoading(true);
    interestApi.list(tab).then(setInterests).catch(()=>{}).finally(()=>setLoading(false));
  };
  useEffect(()=>{ load(); },[tab]);

  const respond = async (id, status) => {
    try { await interestApi.respond(id,{status}); load(); }
    catch(ex) { alert(ex.message); }
  };

  const statusBadge = { pending:'badge-gold', accepted:'badge-teal', declined:'badge-rose' };

  return (
    <div>
      <Navbar/>
      <div className="wrap" style={{ maxWidth:680, padding:'40px 24px' }}>
        <h1 style={{ marginBottom:22 }}>Interests</h1>
        {isSis && (
          <div style={{ display:'flex', gap:8, marginBottom:20 }}>
            {['received','sent'].map(t=>(
              <button key={t} className={`btn btn-sm ${tab===t?'btn-primary':'btn-ghost'}`} onClick={()=>setTab(t)}>
                {t==='received'?'Received':'Sent'}
              </button>
            ))}
          </div>
        )}
        {loading
          ? <div className="center"><div className="spinner"/></div>
          : interests.length===0
          ? <div className="card" style={{ textAlign:'center', padding:40, color:'var(--ink-m)' }}>No interests {tab} yet.</div>
          : <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {interests.map(i=>{
                const other = tab==='received' ? i.sender : i.receiver;
                return (
                  <div key={i.id} className="card" style={{ display:'flex', gap:14, alignItems:'flex-start' }}>
                    <div style={{ width:46, height:46, borderRadius:'50%', background:'var(--teal)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:16, flexShrink:0 }}>
                      {other?.profile?.displayName?.[0]||'?'}
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:8, marginBottom:4 }}>
                        <div>
                          <div style={{ fontWeight:600 }}>{other?.profile?.displayName||other?.email}</div>
                          <div style={{ fontSize:12, color:'var(--ink-m)' }}>{new Date(i.sentAt).toLocaleDateString('en-NG',{day:'numeric',month:'short',year:'numeric'})}</div>
                        </div>
                        <span className={`badge ${statusBadge[i.status]||'badge-muted'}`}>{i.status}</span>
                      </div>
                      {i.message && <p style={{ fontSize:13, fontStyle:'italic', color:'var(--ink-s)', paddingLeft:12, borderLeft:'3px solid var(--border)', marginTop:6 }}>"{i.message}"</p>}
                      {isSis && tab==='received' && i.status==='pending' && (
                        <div style={{ display:'flex', gap:8, marginTop:12 }}>
                          <button className="btn btn-primary btn-sm" onClick={()=>respond(i.id,'accepted')}>✓ Accept</button>
                          <button className="btn btn-ghost btn-sm"   onClick={()=>respond(i.id,'declined')}>✗ Decline</button>
                        </div>
                      )}
                      {i.status==='accepted' && (
                        <div className="alert alert-success" style={{ marginTop:10, padding:'7px 12px' }}>
                          ✅ Accepted — wali contact is now visible to the brother.
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
        }
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SUBSCRIBE
═══════════════════════════════════════════════ */
export function Subscribe() {
  const [plans,   setPlans]   = useState({});
  const [busy,    setBusy]    = useState('');
  const [current, setCurrent] = useState(null);

  useEffect(()=>{
    subApi.plans().then(setPlans).catch(()=>{});
    subApi.my().then(setCurrent).catch(()=>{});
  },[]);

  const subscribe = async key => {
    setBusy(key);
    try {
      const { authorizationUrl } = await subApi.initialize(key);
      window.location.href = authorizationUrl;
    } catch(ex) { alert(ex.message); setBusy(''); }
  };

  const planKeys = ['basic','researcher','premium'];

  return (
    <div>
      <Navbar/>
      <div className="wrap" style={{ maxWidth:920, padding:'48px 24px', textAlign:'center' }}>
        <h1 style={{ marginBottom:10 }}>Choose Your Plan</h1>
        <p style={{ color:'var(--ink-m)', marginBottom:48, fontWeight:300 }}>Sisters always join free. Brothers subscribe to browse.</p>
        {current && (
          <div className="alert alert-success" style={{ maxWidth:420, margin:'0 auto 32px' }}>
            ✅ You have an active <strong>{current.planName}</strong> plan.
          </div>
        )}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:22 }}>
          {planKeys.map(key=>{
            const plan = plans[key]; if (!plan) return null;
            const isHL = key==='researcher';
            return (
              <div key={key} style={{ borderRadius:20, padding:'32px 26px', display:'flex', flexDirection:'column', gap:18, border: isHL ? '2px solid var(--gold)' : '1px solid var(--cream-dd)', background: isHL ? 'var(--gold-p)' : '#fff', position:'relative' }}>
                {isHL && <div style={{ position:'absolute', top:0, right:22, background:'var(--gold)', color:'#fff', fontSize:11, fontWeight:700, padding:'4px 14px', borderRadius:'0 0 10px 10px', letterSpacing:.5 }}>POPULAR</div>}
                <div style={{ fontFamily:'var(--fd)', fontSize:22, fontWeight:600, color: isHL ? 'var(--gold)' : 'var(--teal)' }}>{plan.name}</div>
                <div style={{ fontFamily:'var(--fd)', fontSize:38, fontWeight:300 }}>
                  ₦{Number(plan.amount).toLocaleString()}
                  <span style={{ fontFamily:'var(--fb)', fontSize:14, color:'var(--ink-m)', fontWeight:300 }}>/month</span>
                </div>
                <ul style={{ listStyle:'none', flex:1, display:'flex', flexDirection:'column', gap:10, textAlign:'left' }}>
                  <li style={pF}><span style={{ color:'var(--gold)' }}>✦</span> Browse all approved sister profiles</li>
                  <li style={pF}><span style={{ color:'var(--gold)' }}>✦</span> Send up to {plan.interestsLimit===999?'unlimited':plan.interestsLimit} interests</li>
                  <li style={pF}><span style={{ color:'var(--gold)' }}>✦</span> {plan.canMessage ? 'Message after acceptance' : 'Interest only (no direct messages)'}</li>
                  {isHL   && <li style={pF}><span style={{ color:'var(--gold)' }}>✦</span> View all approved photos</li>}
                  {key==='premium' && <li style={pF}><span style={{ color:'var(--gold)' }}>✦</span> Profile highlighted in search</li>}
                  {key==='premium' && <li style={pF}><span style={{ color:'var(--gold)' }}>✦</span> Dedicated support</li>}
                </ul>
                <button
                  className={`btn btn-full ${isHL ? 'btn-gold' : 'btn-outline'}`}
                  onClick={()=>subscribe(key)}
                  disabled={!!busy || current?.planName===plan.name}>
                  {busy===key ? 'Redirecting to Paystack…' : current?.planName===plan.name ? 'Current Plan ✓' : 'Subscribe Now'}
                </button>
              </div>
            );
          })}
        </div>
        <p style={{ marginTop:32, fontSize:13, color:'var(--ink-m)' }}>Payments processed securely via Paystack. Cancel anytime.</p>
      </div>
    </div>
  );
}
const pF = { fontSize:14, color:'var(--ink-s)', display:'flex', gap:8, fontWeight:300, alignItems:'flex-start' };

/* ═══════════════════════════════════════════════
   PAYSTACK RETURN PAGE
═══════════════════════════════════════════════ */
export function PaystackReturn() {
  const [params]  = useSearchParams();
  const navigate  = useNavigate();
  const { refreshUser } = useAuth();
  const [status, setStatus] = useState('verifying');

  useEffect(()=>{
    const ref = params.get('reference') || params.get('trxref');
    if (!ref) { setStatus('error'); return; }
    subApi.verify(ref)
      .then(()=>{ setStatus('success'); refreshUser(); setTimeout(()=>navigate('/browse'),2800); })
      .catch(()=>setStatus('error'));
  },[]);

  return (
    <div>
      <Navbar/>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'center', minHeight:'80vh', padding:20 }}>
        <div className="card" style={{ maxWidth:420, textAlign:'center', padding:'48px 32px' }}>
          {status==='verifying' && <>
            <div className="spinner" style={{ margin:'0 auto 22px' }}/>
            <h2 style={{ marginBottom:10 }}>Verifying Payment…</h2>
            <p style={{ color:'var(--ink-m)', fontWeight:300 }}>Please wait, do not close this page.</p>
          </>}
          {status==='success' && <>
            <div style={{ fontSize:60, marginBottom:18 }}>🎉</div>
            <h2 style={{ marginBottom:10 }}>Subscription Active!</h2>
            <p style={{ color:'var(--ink-m)', fontWeight:300 }}>JazakAllahu khayran. Redirecting you to browse profiles…</p>
          </>}
          {status==='error' && <>
            <div style={{ fontSize:60, marginBottom:18 }}>❌</div>
            <h2 style={{ marginBottom:10 }}>Verification Failed</h2>
            <p style={{ color:'var(--ink-m)', marginBottom:22, fontWeight:300 }}>Could not verify your payment. Please contact support if you were charged.</p>
            <button className="btn btn-primary" onClick={()=>navigate('/subscribe')}>Back to Plans</button>
          </>}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   SETTINGS
═══════════════════════════════════════════════ */
export function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <Navbar/>
      <div className="wrap" style={{ maxWidth:560, padding:'40px 24px' }}>
        <h1 style={{ marginBottom:28 }}>Settings</h1>
        <div className="card" style={{ marginBottom:16 }}>
          <h3 style={{ marginBottom:14 }}>Account</h3>
          <p style={{ fontSize:14, marginBottom:6 }}><strong>Email:</strong> {user?.email}</p>
          <p style={{ fontSize:14, marginBottom:6 }}><strong>Role:</strong> {user?.role}</p>
          <p style={{ fontSize:14, marginBottom:6 }}><strong>Subscription:</strong> {user?.subscriptionStatus}</p>
          <p style={{ fontSize:14 }}><strong>Member since:</strong> {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</p>
        </div>
        <div className="card" style={{ marginBottom:16 }}>
          <h3 style={{ marginBottom:10 }}>Profile</h3>
          <p style={{ fontSize:14, color:'var(--ink-m)', marginBottom:14 }}>Need to update your profile information?</p>
          <button className="btn btn-outline btn-sm" onClick={()=>navigate('/profile/build')}>Edit Profile</button>
        </div>
        <div className="card" style={{ border:'1px solid var(--rose)' }}>
          <h3 style={{ marginBottom:10, color:'var(--rose)' }}>Logout</h3>
          <p style={{ fontSize:14, color:'var(--ink-m)', marginBottom:14 }}>This will clear your current session.</p>
          <button className="btn btn-danger" onClick={()=>{ logout(); navigate('/'); }}>Logout</button>
        </div>
      </div>
    </div>
  );
}

export default BuildProfile;
