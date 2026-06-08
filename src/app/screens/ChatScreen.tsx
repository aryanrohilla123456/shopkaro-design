import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Phone, Video, MoreVertical, Send, Image, Smile, BadgeCheck } from 'lucide-react';
import { conversations } from '../data/appData';
import { toast } from 'sonner';

interface ChatScreenProps {
  onNavigate: (screen: any, data?: any) => void;
  onBack: () => void;
  chatId?: number;
}

export default function ChatScreen({ onNavigate, onBack, chatId }: ChatScreenProps) {
  const convo = conversations.find(c => c.id === chatId) || conversations[0];
  const [messages, setMessages] = useState(convo.messages);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const newMsg = { id: Date.now(), from: 'me' as const, text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    // Auto reply
    setTimeout(() => {
      const replies = ['Sure, let me check!', 'I will get back to you shortly.', 'Yes, that works for me!', 'Can we meet tomorrow?', 'The price is negotiable.'];
      const reply = { id: Date.now() + 1, from: 'them' as const, text: replies[Math.floor(Math.random() * replies.length)], time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setMessages(prev => [...prev, reply]);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div
        className="flex items-center gap-3 px-4 pt-14 pb-4 border-b"
        style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
      >
        <button onClick={onBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--muted)' }}>
          <ArrowLeft style={{ width: 18, height: 18 }} />
        </button>
        <div className="relative">
          <img src={convo.avatar} alt={convo.name} className="w-10 h-10 rounded-full object-cover" style={{ background: 'var(--muted)' }} />
          {convo.online && <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card" style={{ background: '#4CAF50' }} />}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1">
            <p style={{ fontSize: '15px', fontWeight: 700, color: 'var(--foreground)' }}>{convo.name}</p>
            {true && <BadgeCheck style={{ width: 14, height: 14, color: 'var(--secondary)' }} />}
          </div>
          <p style={{ fontSize: '12px', color: convo.online ? '#4CAF50' : 'var(--muted-foreground)' }}>
            {convo.online ? 'Online' : 'Offline'}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => toast.info('Calling...')} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--muted)' }}>
            <Phone style={{ width: 16, height: 16 }} />
          </button>
          <button onClick={() => toast.info('Video call coming soon')} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--muted)' }}>
            <Video style={{ width: 16, height: 16 }} />
          </button>
        </div>
      </div>

      {/* Product reference */}
      <div
        className="flex items-center gap-3 mx-4 my-2 p-3 rounded-2xl"
        style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
      >
        <img src={convo.productImage} alt={convo.product} className="w-10 h-10 rounded-xl object-cover" />
        <div>
          <p style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>Discussing:</p>
          <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--foreground)' }}>{convo.product}</p>
        </div>
        <button
          onClick={() => onNavigate('product-detail', { productId: 1 })}
          className="ml-auto text-xs font-semibold px-3 py-1.5 rounded-xl"
          style={{ background: 'var(--primary)', color: '#fff' }}
        >
          View
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            {msg.from === 'them' && (
              <img src={convo.avatar} alt="" className="w-7 h-7 rounded-full mr-2 self-end mb-1 flex-shrink-0" style={{ background: 'var(--muted)' }} />
            )}
            <div
              className="max-w-[72%] px-4 py-2.5 rounded-2xl"
              style={{
                background: msg.from === 'me' ? 'var(--primary)' : 'var(--card)',
                color: msg.from === 'me' ? '#fff' : 'var(--foreground)',
                borderBottomRightRadius: msg.from === 'me' ? '6px' : '18px',
                borderBottomLeftRadius: msg.from === 'me' ? '18px' : '6px',
                boxShadow: 'var(--shadow-xs)',
                border: msg.from === 'them' ? '1px solid var(--border)' : 'none',
              }}
            >
              <p style={{ fontSize: '14px', lineHeight: 1.5 }}>{msg.text}</p>
              <p style={{ fontSize: '10px', opacity: 0.65, textAlign: 'right', marginTop: '3px' }}>{msg.time}</p>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t flex items-center gap-2" style={{ borderColor: 'var(--border)', background: 'var(--card)' }}>
        <button onClick={() => toast.info('Image sharing coming soon')}>
          <Image style={{ width: 22, height: 22, color: 'var(--muted-foreground)' }} />
        </button>
        <div className="flex-1 flex items-center rounded-2xl px-4 py-2.5" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: 'var(--foreground)' }}
          />
          <button onClick={() => toast.info('Emoji picker coming soon')}>
            <Smile style={{ width: 18, height: 18, color: 'var(--muted-foreground)' }} />
          </button>
        </div>
        <button
          onClick={sendMessage}
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: input.trim() ? 'var(--primary)' : 'var(--muted)' }}
        >
          <Send style={{ width: 18, height: 18, color: input.trim() ? '#fff' : 'var(--muted-foreground)' }} />
        </button>
      </div>
    </div>
  );
}
