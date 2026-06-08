import { useState } from 'react';
import { Search, SlidersHorizontal, Star, Heart, MapPin, BadgeCheck, ArrowLeft } from 'lucide-react';
import { products, categories } from '../data/appData';
import { toast } from 'sonner';

interface ExploreScreenProps {
  onNavigate: (screen: any, data?: any) => void;
}

const sortOptions = ['Newest', 'Price: Low', 'Price: High', 'Rating'];

export default function ExploreScreen({ onNavigate }: ExploreScreenProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sort, setSort] = useState('Newest');
  const [favs, setFavs] = useState<number[]>([]);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');

  const toggleFav = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavs(p => p.includes(id) ? p.filter(f => f !== id) : [...p, id]);
    toast.success(favs.includes(id) ? 'Removed from favorites' : 'Added to favorites');
  };

  let filtered = products.filter(p => {
    const matchQ = p.title.toLowerCase().includes(query.toLowerCase()) || p.location.toLowerCase().includes(query.toLowerCase());
    const matchC = activeCategory === 'all' || p.category === activeCategory;
    return matchQ && matchC;
  });

  if (sort === 'Price: Low') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'Price: High') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'Rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen bg-background pb-28">
      <div className="sticky top-0 z-40 px-4 pt-14 pb-3 border-b" style={{ background: 'rgba(245,244,255,0.95)', backdropFilter: 'blur(20px)', borderColor: 'var(--border)' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: 10 }}>Explore</h1>
        <div className="flex gap-2 mb-3">
          <div className="flex-1 flex items-center gap-2 px-4 h-11 rounded-2xl" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
            <Search style={{ width: 15, height: 15, color: 'var(--muted-foreground)', flexShrink: 0 }} />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." className="flex-1 bg-transparent outline-none text-sm" style={{ color: 'var(--foreground)' }} />
          </div>
          <button className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: 'var(--primary)' }}>
            <SlidersHorizontal style={{ width: 16, height: 16, color: '#fff' }} />
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {[{ id: 'all', name: 'All' }, ...categories].map(c => (
            <button key={c.id} onClick={() => setActiveCategory(c.id)}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{ background: activeCategory === c.id ? 'var(--primary)' : 'var(--muted)', color: activeCategory === c.id ? '#fff' : 'var(--foreground)', border: '1px solid var(--border)' }}>
              {'emoji' in c ? c.emoji + ' ' : ''}{c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <p style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{filtered.length} results</p>
        <div className="flex items-center gap-2">
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="text-xs font-semibold rounded-xl px-3 py-1.5 outline-none"
            style={{ background: 'var(--muted)', color: 'var(--foreground)', border: '1px solid var(--border)' }}>
            {sortOptions.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>

      <div className="px-4 grid grid-cols-2 gap-3">
        {filtered.map(item => (
          <button key={item.id} onClick={() => onNavigate('product-detail', { productId: item.id })}
            className="rounded-2xl overflow-hidden text-left"
            style={{ background: 'var(--card)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--border)' }}>
            <div className="relative h-36">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(0,0,0,0.4) 0%,transparent 55%)' }} />
              <button onClick={e => toggleFav(item.id, e)} className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.9)' }}>
                <Heart style={{ width: 12, height: 12, color: favs.includes(item.id) ? '#FF5A5F' : '#888', fill: favs.includes(item.id) ? '#FF5A5F' : 'transparent' }} />
              </button>
              {item.badge && (
                <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md text-xs font-bold" style={{ background: 'var(--accent)', color: '#fff' }}>{item.badge}</span>
              )}
              <div className="absolute bottom-2 left-2 flex items-center gap-1">
                <Star style={{ width: 10, height: 10, color: '#FFD700', fill: '#FFD700' }} />
                <span style={{ fontSize: '10px', color: '#fff', fontWeight: 700 }}>{item.rating}</span>
              </div>
            </div>
            <div className="p-2.5">
              <div className="flex items-center gap-0.5 mb-0.5">
                <span style={{ fontSize: '10px', color: 'var(--muted-foreground)' }}>{item.seller.name}</span>
                {item.seller.verified && <BadgeCheck style={{ width: 10, height: 10, color: 'var(--secondary)' }} />}
              </div>
              <p style={{ fontSize: '12px', fontWeight: 600, lineHeight: 1.3 }} className="line-clamp-2 mb-1">{item.title}</p>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: '13px', fontWeight: 800, color: 'var(--primary)' }}>{item.price.toLocaleString()} ₹</span>
                <div className="flex items-center gap-0.5">
                  <MapPin style={{ width: 9, height: 9, color: 'var(--muted-foreground)' }} />
                  <span style={{ fontSize: '10px', color: 'var(--muted-foreground)' }}>{item.location}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20">
          <p style={{ fontSize: '40px' }}>🔍</p>
          <p style={{ fontSize: '16px', fontWeight: 700, marginTop: 12 }}>No results found</p>
          <button onClick={() => { setQuery(''); setActiveCategory('all'); }} className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: 'var(--primary)' }}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
