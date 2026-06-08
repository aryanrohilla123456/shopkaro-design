import { useState } from 'react';
import { Search, Edit, CheckCheck, BadgeCheck } from 'lucide-react';
import { conversations } from '../data/appData';

interface MessagesScreenProps {
  onNavigate: (screen: any, data?: any) => void;
}

export default function MessagesScreen({ onNavigate }: MessagesScreenProps) {
  const [query, setQuery] = useState('');
  const filtered = conversations.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.product.toLowerCase().includes(query.toLowerCase())
  );
  const totalUnread = conversations.reduce((s, c) => s + c.unread, 0);

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Header */}
      <div className="sticky top-0 z-40 px-4 pt-14 pb-3 border-b" style={{ background: 'rgba(245,244,255,0.95)', backdropFilter: 'blur(20px)', borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px' }}>Messages</h1>
            {totalUnread > 0 && <p style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{totalUnread} unread</p>}
          </div>
          <button onClick={() => onNavigate('auth')} className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'var(--muted)' }}>
            <Edit style={{ width: 18, height: 18, color: 'var(--primary)' }} />
          </button>
        </div>
        <div className="flex items-center gap-2 px-4 h-10 rounded-2xl" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
          <Search style={{ width: 15, height: 15, color: 'var(--muted-foreground)', flexShrink: 0 }} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search messages…"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: 'var(--foreground)' }}
          />
        </div>
      </div>

      {/* Online users */}
      <div className="px-4 pt-4 pb-2">
        <p style={{ fontSize: '12px', fontWeight: 700, color: 'var(--muted-foreground)', marginBottom: 10 }}>ONLINE NOW</p>
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
          {conversations.filter(c => c.online).map(c => (
            <button key={c.id} onClick={() => onNavigate('chat', { chatId: c.id })} className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className="relative">
                <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full" style={{ background: 'var(--muted)' }} />
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-background" style={{ background: '#4CAF50' }} />
              </div>
              <span style={{ fontSize: '11px', fontWeight: 500, color: 'var(--foreground)' }}>{c.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="h-px mx-4 mb-2" style={{ background: 'var(--border)' }} />

      {/* Conversation list */}
      <div className="px-4 space-y-1">
        {filtered.map(convo => (
          <button
            key={convo.id}
            onClick={() => onNavigate('chat', { chatId: convo.id })}
            className="w-full flex items-center gap-3 p-3 rounded-2xl text-left"
            style={{ background: convo.unread > 0 ? 'rgba(91,76,219,0.05)' : 'transparent', transition: 'background 0.15s' }}
          >
            <div className="relative flex-shrink-0">
              <img src={convo.avatar} alt={convo.name} className="w-12 h-12 rounded-full" style={{ background: 'var(--muted)' }} />
              {convo.online && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background" style={{ background: '#4CAF50' }} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <div className="flex items-center gap-1">
                  <span style={{ fontSize: '14px', fontWeight: convo.unread > 0 ? 700 : 600, color: 'var(--foreground)' }}>{convo.name}</span>
                  <BadgeCheck style={{ width: 12, height: 12, color: 'var(--secondary)' }} />
                </div>
                <div className="flex items-center gap-1.5">
                  <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{convo.time}</span>
                  {convo.unread > 0 && (
                    <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'var(--primary)', color: '#fff' }}>
                      {convo.unread}
                    </span>
                  )}
                </div>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--muted-foreground)', fontWeight: convo.unread > 0 ? 600 : 400 }} className="line-clamp-1">
                {convo.lastMessage}
              </p>
              <p style={{ fontSize: '11px', color: 'var(--primary)', marginTop: 2 }} className="line-clamp-1">
                📦 {convo.product}
              </p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <p style={{ fontSize: '40px' }}>💬</p>
          <p style={{ fontSize: '16px', fontWeight: 700, marginTop: 12 }}>No messages yet</p>
          <p style={{ fontSize: '13px', color: 'var(--muted-foreground)', marginTop: 4 }}>Start chatting with sellers</p>
          <button onClick={() => onNavigate('explore')} className="mt-6 px-6 py-3 rounded-2xl font-semibold text-sm text-white" style={{ background: 'var(--primary)' }}>
            Browse Products
          </button>
        </div>
      )}
    </div>
  );
}
