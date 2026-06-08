import { useState } from 'react';
import { Search, X, TrendingUp, Clock, ArrowLeft, Star, MapPin } from 'lucide-react';
import { products } from '../data/appData';

interface SearchScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

const trending = ['iPhone 15', 'Toyota Corolla', 'Laptop', 'Samsung Galaxy', 'Sofa Set', 'Nike Shoes'];
const recent = ['MacBook Pro', 'Honda Civic'];

export default function SearchScreen({ onNavigate }: SearchScreenProps) {
  const [q, setQ] = useState('');
  const results = q.length > 1 ? products.filter(p => p.title.toLowerCase().includes(q.toLowerCase()) || p.location.toLowerCase().includes(q.toLowerCase())) : [];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 px-4 pt-14 pb-3 border-b" style={{ background: 'rgba(245,244,255,0.95)', backdropFilter: 'blur(20px)', borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-3">
          <button onClick={() => onNavigate('home')} className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: 'var(--muted)' }}>
            <ArrowLeft style={{ width: 18, height: 18 }} />
          </button>
          <div className="flex-1 flex items-center gap-2 px-4 h-11 rounded-2xl" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
            <Search style={{ width: 15, height: 15, color: 'var(--muted-foreground)', flexShrink: 0 }} />
            <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search products, services..." className="flex-1 bg-transparent outline-none text-sm" style={{ color: 'var(--foreground)' }} />
            {q && <button onClick={() => setQ('')}><X style={{ width: 14, height: 14, color: 'var(--muted-foreground)' }} /></button>}
          </div>
        </div>
      </div>

      {!q ? (
        <div className="px-4 pt-5">
          {recent.length > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="flex items-center gap-1.5 font-bold" style={{ fontSize: '14px' }}><Clock style={{ width: 14, height: 14, color: 'var(--primary)' }} /> Recent</p>
                <button style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: 600 }}>Clear</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recent.map(t => (
                  <button key={t} onClick={() => setQ(t)} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
                    style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
                    <Clock style={{ width: 12, height: 12, color: 'var(--muted-foreground)' }} /> {t}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <p className="flex items-center gap-1.5 font-bold mb-3" style={{ fontSize: '14px' }}><TrendingUp style={{ width: 14, height: 14, color: 'var(--accent)' }} /> Trending</p>
            <div className="flex flex-wrap gap-2">
              {trending.map((t, i) => (
                <button key={t} onClick={() => setQ(t)} className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm"
                  style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '11px' }}>#{i + 1}</span> {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4 pt-4">
          <p style={{ fontSize: '12px', color: 'var(--muted-foreground)', marginBottom: 12 }}>{results.length} results for "{q}"</p>
          {results.length === 0 ? (
            <div className="flex flex-col items-center py-16">
              <p style={{ fontSize: '40px' }}>🔍</p>
              <p style={{ fontSize: '16px', fontWeight: 700, marginTop: 12 }}>No results</p>
              <p style={{ fontSize: '13px', color: 'var(--muted-foreground)', marginTop: 4 }}>Try different keywords</p>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map(item => (
                <button key={item.id} onClick={() => onNavigate('product-detail', { productId: item.id })}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl text-left"
                  style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-xs)' }}>
                  <img src={item.image} alt={item.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p style={{ fontSize: '14px', fontWeight: 600 }} className="line-clamp-2">{item.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Star style={{ width: 11, height: 11, color: '#FFD700', fill: '#FFD700' }} />
                      <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{item.rating}</span>
                      <MapPin style={{ width: 10, height: 10, color: 'var(--muted-foreground)' }} />
                      <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{item.location}</span>
                    </div>
                    <p style={{ fontSize: '15px', fontWeight: 800, color: 'var(--primary)', marginTop: 2 }}>{item.price.toLocaleString()} ₹</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
