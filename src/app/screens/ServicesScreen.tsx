import { useState } from 'react';
import { Search, Star, MapPin, Clock, BadgeCheck, Phone } from 'lucide-react';
import { services, serviceCategories } from '../data/appData';
import { toast } from 'sonner';

interface ServicesScreenProps {
  onNavigate: (screen: any, data?: any) => void;
}

export default function ServicesScreen({ onNavigate }: ServicesScreenProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('all');

  const filtered = services.filter(s => {
    const matchQ = s.title.toLowerCase().includes(query.toLowerCase()) || s.category.toLowerCase().includes(query.toLowerCase());
    const matchC = active === 'all' || s.category === active;
    return matchQ && matchC;
  });

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="sticky top-0 z-40 px-4 pt-14 pb-3 border-b" style={{ background: 'rgba(245,244,255,0.95)', backdropFilter: 'blur(20px)', borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between mb-3">
          <h1 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px' }}>Services</h1>
          <button onClick={() => onNavigate('auth')} className="px-3 py-1.5 rounded-xl text-xs font-bold text-white" style={{ background: 'var(--primary)' }}>+ Post Service</button>
        </div>
        <div className="flex items-center gap-2 px-4 h-11 rounded-2xl mb-3" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
          <Search style={{ width: 15, height: 15, color: 'var(--muted-foreground)', flexShrink: 0 }} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search services..." className="flex-1 bg-transparent outline-none text-sm" style={{ color: 'var(--foreground)' }} />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {[{ id: 'all', name: 'All', emoji: 'star' }, ...serviceCategories].map(c => (
            <button key={c.id} onClick={() => setActive(c.id)} className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{ background: active === c.id ? 'var(--primary)' : 'var(--muted)', color: active === c.id ? '#fff' : 'var(--foreground)', border: '1px solid var(--border)' }}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pt-3 pb-1">
        <p style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{filtered.length} services available</p>
      </div>

      <div className="px-4 space-y-4">
        {filtered.map(svc => (
          <div key={svc.id} className="rounded-2xl overflow-hidden" style={{ background: 'var(--card)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--border)' }}>
            <div className="relative h-40">
              <img src={svc.image} alt={svc.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 60%)' }} />
              <span className="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold" style={{ background: 'var(--primary)', color: '#fff' }}>{svc.badge}</span>
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <div className="flex items-center gap-1">
                  <Star style={{ width: 11, height: 11, color: '#FFD700', fill: '#FFD700' }} />
                  <span style={{ fontSize: '13px', color: '#fff', fontWeight: 700 }}>{svc.rating}</span>
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>({svc.reviews})</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock style={{ width: 11, height: 11, color: 'rgba(255,255,255,0.8)' }} />
                  <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.8)' }}>{svc.responseTime}</span>
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: 4 }}>{svc.title}</h3>
              <p style={{ fontSize: '13px', color: 'var(--muted-foreground)', lineHeight: 1.5, marginBottom: 10 }} className="line-clamp-2">{svc.description}</p>
              <div className="flex items-center gap-2 mb-4">
                <img src={svc.provider.avatar} alt={svc.provider.name} className="w-7 h-7 rounded-full" style={{ background: 'var(--muted)' }} />
                <span style={{ fontSize: '13px', fontWeight: 600 }}>{svc.provider.name}</span>
                {svc.provider.verified && <BadgeCheck style={{ width: 13, height: 13, color: 'var(--secondary)' }} />}
                <div className="ml-auto flex items-center gap-1">
                  <MapPin style={{ width: 11, height: 11, color: 'var(--muted-foreground)' }} />
                  <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{svc.location}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: 'var(--primary)' }}>{svc.price.toLocaleString()} ₹</span>
                  <span style={{ fontSize: '11px', color: 'var(--muted-foreground)', marginLeft: 4 }}>{svc.priceUnit}</span>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toast.success('Calling provider...')} className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
                    <Phone style={{ width: 16, height: 16, color: 'var(--primary)' }} />
                  </button>
                  <button onClick={() => onNavigate('messages')} className="px-5 h-10 rounded-2xl font-semibold text-sm text-white" style={{ background: 'var(--primary)' }}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <p style={{ fontSize: '40px' }}>🔧</p>
          <p style={{ fontSize: '16px', fontWeight: 700, marginTop: 12 }}>No services found</p>
          <button onClick={() => { setQuery(''); setActive('all'); }} className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: 'var(--primary)' }}>Clear Filter</button>
        </div>
      )}
    </div>
  );
}
