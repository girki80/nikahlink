import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar.jsx';

export default function Landing() {
  return (
    <div>
      <Navbar />

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.pat} aria-hidden />
        {/* Animated rings */}
        <div style={{ ...s.ring, width:680, height:680, animationDuration:'90s' }} aria-hidden />
        <div style={{ ...s.ring, width:480, height:480, borderColor:'rgba(26,92,78,.08)', animationDuration:'60s', animationDirection:'reverse' }} aria-hidden />
        <div style={{ ...s.ring, width:300, height:300, borderStyle:'dashed', animationDuration:'38s' }} aria-hidden />

        <div className="wrap" style={s.heroInner}>
          <div style={s.heroText}>
            <div style={s.tag}>☽ &nbsp;Halal · Trusted · Purposeful</div>
            <div style={s.arabic} lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
            <h1 style={s.h1}>
              Find Your<br/>
              <em style={{ fontStyle:'italic', color:'var(--teal)' }}>Righteous</em><br/>
              <span style={{ color:'var(--gold)' }}>Partner</span>
            </h1>
            <p style={s.sub}>A dignified Islamic marriage platform. Every connection guided by faith, protected by proper boundaries, and honoured by wali involvement.</p>
            <div style={s.ctas}>
              <Link to="/register?role=brother" className="btn btn-primary btn-lg">I'm Looking to Marry</Link>
              <Link to="/register?role=sister"  className="btn btn-outline btn-lg">Create My Profile</Link>
            </div>
            <p style={s.note}>Sisters register free · Brothers subscribe to browse · Wali at every step</p>
          </div>
          <div style={s.orb} aria-hidden>
            <div style={s.orbInner} />
            <span style={s.moon}>☽</span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={s.stats}>
        {[['2,400+','Sister Profiles'],['1,800+','Brothers Registered'],['340+','Marriages — Alhamdulillah'],['100%','Wali-Approved Process']].map(([n,l]) => (
          <div key={l} style={s.stat}>
            <div style={s.statN}>{n}</div>
            <div style={s.statL}>{l}</div>
          </div>
        ))}
      </div>

      {/* HOW IT WORKS */}
      <section className="section" id="how">
        <div className="wrap" style={{ textAlign:'center' }}>
          <div style={s.eyebrow}>The Process</div>
          <h2 style={{ marginBottom:14 }}>Halal from <em style={{ fontFamily:'var(--fd)', fontStyle:'italic' }}>the very first step</em></h2>
          <p style={s.secSub}>No shortcuts. No free mixing. Every interaction designed around Islamic values.</p>
          <div style={s.howGrid}>
            {[
              ['01','Sisters Create Profiles','Sisters build a detailed profile covering deen, background and wali details. Every profile is reviewed by admin before going live.'],
              ['02','Brothers Build & Subscribe','Brothers complete their own profile first, then subscribe to unlock access to sister profiles. No profile, no subscription.'],
              ['03','Express Interest','Browse with Islamic-context filters and send a respectful interest request. Sisters accept or decline on their own terms.'],
              ['04','Wali Takes Over','Once she accepts, her wali contact is shared. All communication flows through the guardian — exactly as it should be.'],
            ].map(([n,t,d]) => (
              <div key={n} style={s.howCard}>
                <div style={s.howN}>{n}</div>
                <h3 style={{ marginBottom:10 }}>{t}</h3>
                <p style={{ fontSize:14, color:'var(--ink-m)', lineHeight:1.8, fontWeight:300 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section className="section section-muted" id="plans">
        <div className="wrap" style={{ textAlign:'center' }}>
          <div style={s.eyebrow}>For Brothers</div>
          <h2 style={{ marginBottom:14 }}>Simple, Honest Pricing</h2>
          <p style={s.secSub}>Sisters always join free. Brothers subscribe to connect.</p>
          <div style={s.plansGrid}>
            {[
              { name:'Basic', price:'₦2,500', period:'/month', color:'var(--teal)', features:['Browse all sister profiles','Send up to 10 interests','View primary photo','Email support'], highlight:false },
              { name:'Researcher', price:'₦5,000', period:'/month', color:'var(--gold)', features:['Everything in Basic','Send up to 30 interests','View all photos','Message after acceptance','Priority support'], highlight:true },
              { name:'Premium', price:'₦10,000', period:'/month', color:'var(--teal)', features:['Everything in Researcher','Unlimited interests','Advanced filters','Profile highlighted','Dedicated support'], highlight:false },
            ].map(p => (
              <div key={p.name} style={{ ...s.plan, ...(p.highlight ? s.planHL : {}) }}>
                {p.highlight && <div style={s.planBadge}>POPULAR</div>}
                <div style={{ fontFamily:'var(--fd)', fontSize:22, fontWeight:600, color:p.color, marginBottom:10 }}>{p.name}</div>
                <div style={{ fontFamily:'var(--fd)', fontSize:40, fontWeight:300 }}>{p.price}<span style={{ fontSize:14, color:'var(--ink-m)', fontFamily:'var(--fb)', fontWeight:300 }}>{p.period}</span></div>
                <ul style={s.planFeats}>
                  {p.features.map(f => <li key={f} style={s.planFeat}><span style={{ color:'var(--gold)' }}>✦</span>{f}</li>)}
                </ul>
                <Link to="/register" className={`btn btn-full ${p.highlight ? 'btn-gold' : 'btn-outline'}`} style={{ marginTop:'auto' }}>Get Started</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="section section-white">
        <div className="wrap" style={{ textAlign:'center' }}>
          <div style={s.eyebrow}>Why NikahLink</div>
          <h2 style={{ marginBottom:48 }}>Built Around <em style={{ fontFamily:'var(--fd)', fontStyle:'italic' }}>Islamic Principles</em></h2>
          <div style={s.trust}>
            {[['🛡️','Wali Required','Contact only through guardian. No direct communication.'],['🔒','Private Profiles','Sisters are invisible to guests and unsubscribed members.'],['✅','Admin Verified','Every profile and photo reviewed before going live.'],['🌙','Islamic Values','Every feature designed around halal interaction.']].map(([i,l,d]) => (
              <div key={l} style={s.trustItem}>
                <div style={s.trustIcon}>{i}</div>
                <div style={{ fontFamily:'var(--fd)', fontSize:18, fontWeight:600, marginBottom:8 }}>{l}</div>
                <p style={{ fontSize:13, color:'var(--ink-m)', lineHeight:1.7 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={s.ctaBanner}>
        <h2 style={{ color:'#fff', marginBottom:14 }}>Begin Your Journey<br/><em style={{ fontStyle:'italic', fontWeight:300 }}>with Bismillah</em></h2>
        <p style={{ color:'rgba(255,255,255,.6)', marginBottom:36, fontWeight:300, fontSize:17 }}>Join thousands of Muslims finding righteous partners through NikahLink.</p>
        <div style={{ display:'flex', gap:14, justifyContent:'center', flexWrap:'wrap' }}>
          <Link to="/register" style={{ padding:'15px 40px', borderRadius:60, background:'#fff', color:'var(--teal)', fontFamily:'var(--fb)', fontWeight:600, fontSize:15, textDecoration:'none', transition:'transform .2s', display:'inline-flex', alignItems:'center' }}>Create My Profile →</Link>
          <Link to="#how" style={{ padding:'15px 40px', borderRadius:60, border:'1.5px solid rgba(255,255,255,.4)', color:'#fff', fontFamily:'var(--fb)', fontSize:15, textDecoration:'none', display:'inline-flex', alignItems:'center' }}>Learn More</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={s.footer}>
        <div className="wrap" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:14 }}>
          <span style={{ fontFamily:'var(--fd)', fontSize:19, color:'#fff', fontWeight:600 }}>☽ NikahLink</span>
          <span style={{ fontSize:13, color:'rgba(255,255,255,.25)', fontStyle:'italic' }}>© 2025 · Built with tawakkul</span>
          <div style={{ display:'flex', gap:20 }}>
            {['Privacy','Terms','Contact'].map(l => <a key={l} href="#" style={{ fontSize:13, color:'rgba(255,255,255,.35)', textDecoration:'none' }}>{l}</a>)}
          </div>
        </div>
      </footer>
    </div>
  );
}

const s = {
  hero:    { minHeight:'100vh', display:'flex', alignItems:'center', background:'linear-gradient(150deg,#fff 0%,var(--cream-d) 55%,var(--cream) 100%)', padding:'100px 0 80px', position:'relative', overflow:'hidden' },
  pat:     { position:'absolute', inset:0, backgroundImage:`url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23b8861e' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`, pointerEvents:'none' },
  ring:    { position:'absolute', borderRadius:'50%', border:'1px solid rgba(184,134,30,.11)', top:'50%', left:'50%', transform:'translate(-50%,-50%)', animation:'spinRing linear infinite', pointerEvents:'none' },
  heroInner: { display:'flex', alignItems:'center', gap:64, position:'relative', zIndex:1, flexWrap:'wrap' },
  heroText:  { flex:1, minWidth:280 },
  tag:     { display:'inline-flex', alignItems:'center', gap:8, padding:'6px 18px', borderRadius:40, background:'var(--gold-p)', border:'1px solid rgba(184,134,30,.22)', fontSize:13, color:'var(--gold)', fontWeight:500, marginBottom:26 },
  arabic:  { fontFamily:'var(--fd)', fontSize:'clamp(17px,2.5vw,24px)', color:'var(--gold)', letterSpacing:2, marginBottom:22 },
  h1:      { marginBottom:26, lineHeight:1 },
  sub:     { fontSize:'clamp(15px,1.8vw,18px)', fontWeight:300, color:'var(--ink-m)', maxWidth:500, lineHeight:1.85, marginBottom:40 },
  ctas:    { display:'flex', gap:14, flexWrap:'wrap', marginBottom:20 },
  note:    { fontSize:13, color:'var(--ink-m)' },
  orb:     { flexShrink:0, width:280, height:280, borderRadius:'50%', border:'1.5px solid rgba(184,134,30,.2)', display:'flex', alignItems:'center', justifyContent:'center', position:'relative', animation:'orbPulse 5s ease-in-out infinite' },
  orbInner:{ position:'absolute', inset:32, borderRadius:'50%', border:'1px solid rgba(26,92,78,.14)', animation:'spinRing 30s linear infinite' },
  moon:    { fontSize:88, lineHeight:1, animation:'moonFloat 6s ease-in-out infinite', position:'relative', zIndex:1 },
  stats:   { background:'var(--ink)', display:'flex', flexWrap:'wrap' },
  stat:    { flex:1, minWidth:140, padding:'32px 40px', textAlign:'center', borderRight:'1px solid rgba(255,255,255,.06)' },
  statN:   { fontFamily:'var(--fd)', fontSize:'clamp(34px,5vw,50px)', fontWeight:300, color:'var(--gold-l)', lineHeight:1, marginBottom:6 },
  statL:   { fontSize:13, color:'rgba(255,255,255,.38)', letterSpacing:.3 },
  eyebrow: { display:'inline-block', padding:'5px 16px', borderRadius:40, background:'var(--teal-p)', color:'var(--teal)', fontSize:12, fontWeight:500, letterSpacing:1, textTransform:'uppercase', marginBottom:16 },
  secSub:  { fontSize:16, color:'var(--ink-m)', fontWeight:300, lineHeight:1.8, maxWidth:520, margin:'0 auto 56px' },
  howGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:2, background:'var(--cream-dd)', borderRadius:20, overflow:'hidden', marginTop:0 },
  howCard: { background:'var(--cream)', padding:'36px 28px', display:'flex', flexDirection:'column', gap:14, transition:'background .2s' },
  howN:    { fontFamily:'var(--fd)', fontSize:56, fontWeight:300, color:'var(--gold)', opacity:.3, lineHeight:1 },
  plansGrid:{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(270px,1fr))', gap:22, marginTop:56, maxWidth:950, marginLeft:'auto', marginRight:'auto' },
  plan:    { borderRadius:20, padding:'34px 28px', display:'flex', flexDirection:'column', gap:18, border:'1px solid var(--cream-dd)', background:'#fff', position:'relative', transition:'transform .22s, box-shadow .22s' },
  planHL:  { border:'2px solid var(--gold)', background:'var(--gold-p)', boxShadow:'0 8px 32px rgba(184,134,30,.15)' },
  planBadge:{ position:'absolute', top:0, right:24, background:'var(--gold)', color:'#fff', fontSize:11, fontWeight:700, padding:'4px 14px', borderRadius:'0 0 10px 10px', letterSpacing:.5 },
  planFeats:{ listStyle:'none', display:'flex', flexDirection:'column', gap:11, flex:1 },
  planFeat: { fontSize:14, color:'var(--ink-s)', display:'flex', gap:10, fontWeight:300, alignItems:'flex-start' },
  trust:   { display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))', gap:40, textAlign:'center' },
  trustItem:{ display:'flex', flexDirection:'column', alignItems:'center', gap:14 },
  trustIcon:{ width:64, height:64, borderRadius:18, background:'var(--cream-d)', border:'1px solid var(--cream-dd)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:26 },
  ctaBanner:{ background:'var(--teal)', padding:'88px 24px', textAlign:'center', position:'relative', overflow:'hidden' },
  footer:  { background:'var(--ink)', padding:'36px 0' },
};

// Inject keyframes
const style = document.createElement('style');
style.textContent = `
@keyframes spinRing { to { transform: translate(-50%,-50%) rotate(360deg); } }
@keyframes orbPulse { 0%,100%{box-shadow:0 0 0 0 rgba(184,134,30,0)}50%{box-shadow:0 0 0 22px rgba(184,134,30,.06)} }
@keyframes moonFloat { 0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)} }
`;
document.head.appendChild(style);
