import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { convoApi } from '../lib/api.js';
import Navbar from '../components/layout/Navbar.jsx';

export default function Messages() {
  const { user } = useAuth();
  const [convos,   setConvos]   = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text,     setText]     = useState('');
  const [sending,  setSending]  = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  const bottomRef = useRef(null);

  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);

  useEffect(() => {
    convoApi.list().then(setConvos).catch(() => {});
  }, []);

  const openConvo = async convo => {
    setSelected(convo);
    try {
      const msgs = await convoApi.messages(convo.id);
      setMessages(msgs);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
    } catch {}
  };

  const send = async e => {
    e.preventDefault();
    if (!text.trim() || !selected) return;
    setSending(true);
    try {
      const msg = await convoApi.sendMessage(selected.id, text);
      setMessages(m => [...m, msg]);
      setText('');
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch(ex) { alert(ex.message); }
    finally { setSending(false); }
  };

  const getOther = c => user?.role === 'brother' ? c.sister : c.brother;
  const showList = !isMobile || !selected;
  const showChat = !isMobile || !!selected;

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100vh' }}>
      <Navbar />
      <div style={{ display:'flex', flex:1, overflow:'hidden' }}>

        {/* Conversation list */}
        {showList && (
          <div style={{ width: isMobile ? '100%' : 280, flexShrink:0, borderRight: isMobile ? 'none' : '1px solid var(--border)', background:'#fff', overflowY:'auto', display:'flex', flexDirection:'column' }}>
            <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)', flexShrink:0 }}>
              <h2 style={{ fontFamily:'var(--fd)', fontSize:20 }}>Messages</h2>
            </div>
            {convos.length === 0 ? (
              <div style={{ padding:24, color:'var(--ink-m)', fontSize:14, lineHeight:1.8 }}>
                No conversations yet.<br/>An interest must be accepted first.
              </div>
            ) : convos.map(c => {
              const other = getOther(c);
              const lastMsg = c.messages?.[0];
              return (
                <div key={c.id} onClick={() => openConvo(c)}
                  style={{ padding:'14px 18px', display:'flex', gap:12, alignItems:'center', cursor:'pointer', borderBottom:'1px solid var(--border)', background: selected?.id === c.id ? 'var(--teal-p)' : 'transparent', transition:'background .12s' }}>
                  <div style={{ width:42, height:42, borderRadius:'50%', background:'var(--teal)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:16, flexShrink:0 }}>
                    {other?.profile?.displayName?.[0] || '?'}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:14 }}>{other?.profile?.displayName || other?.email}</div>
                    {lastMsg && <div style={{ fontSize:12, color:'var(--ink-m)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{lastMsg.content}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Chat area */}
        {showChat && (
          <div style={{ flex:1, display:'flex', flexDirection:'column', background:'var(--cream)', minWidth:0, overflow:'hidden' }}>
            {!selected ? (
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100%', color:'var(--ink-m)', gap:12 }}>
                <div style={{ fontSize:48 }}>💬</div>
                <div style={{ fontSize:15 }}>Select a conversation to begin</div>
              </div>
            ) : <>
              <div style={{ padding:'12px 18px', background:'#fff', borderBottom:'1px solid var(--border)', display:'flex', gap:12, alignItems:'center', flexShrink:0 }}>
                {isMobile && (
                  <button onClick={() => setSelected(null)} style={{ background:'none', border:'none', fontSize:22, color:'var(--teal)', cursor:'pointer', paddingRight:6 }}>←</button>
                )}
                <div style={{ width:36, height:36, borderRadius:'50%', background:'var(--teal)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700 }}>
                  {getOther(selected)?.profile?.displayName?.[0] || '?'}
                </div>
                <div>
                  <div style={{ fontWeight:600 }}>{getOther(selected)?.profile?.displayName}</div>
                  <div style={{ fontSize:12, color:'var(--ink-m)' }}>Active conversation</div>
                </div>
              </div>

              <div style={{ padding:'8px 18px', background:'var(--gold-p)', borderBottom:'1px solid #f0d88a', fontSize:12, color:'#7a5a10', flexShrink:0 }}>
                🌙 Communicate with respect and proper Islamic etiquette. Involve your wali at every stage.
              </div>

              <div style={{ flex:1, overflowY:'auto', padding:'18px', display:'flex', flexDirection:'column', gap:10 }}>
                {messages.map(m => {
                  const mine = m.senderId === user?.id;
                  return (
                    <div key={m.id} style={{ display:'flex', justifyContent: mine ? 'flex-end' : 'flex-start' }}>
                      <div style={{ maxWidth:'75%', padding:'10px 14px', borderRadius:14, lineHeight:1.55, wordBreak:'break-word', fontSize:14,
                        ...(mine
                          ? { background:'var(--teal)', color:'#fff', borderBottomRightRadius:4 }
                          : { background:'#fff', border:'1px solid var(--border)', borderBottomLeftRadius:4 }) }}>
                        {m.content}
                        <div style={{ fontSize:11, opacity:.6, marginTop:4, textAlign: mine ? 'right' : 'left' }}>
                          {new Date(m.sentAt).toLocaleTimeString([],{ hour:'2-digit', minute:'2-digit' })}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={bottomRef} />
              </div>

              <form onSubmit={send} style={{ padding:'10px 14px', background:'#fff', borderTop:'1px solid var(--border)', display:'flex', gap:8, alignItems:'center', flexShrink:0 }}>
                <input value={text} onChange={e => setText(e.target.value)} placeholder="Type a message…"
                  style={{ flex:1, padding:'10px 14px', border:'1.5px solid var(--border)', borderRadius:'var(--r)', fontFamily:'var(--fb)', fontSize:14, outline:'none', minWidth:0 }}/>
                <button type="submit" className="btn btn-primary btn-sm" disabled={sending || !text.trim()}>
                  {sending ? '…' : 'Send'}
                </button>
              </form>
            </>}
          </div>
        )}
      </div>
    </div>
  );
}
