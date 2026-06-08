import { useState, useEffect } from 'react';
import {
  Search, Bell, Heart, ShoppingCart, Star, MapPin, Zap, ChevronRight,
  BadgeCheck, Clock, Shield, TrendingUp, ArrowRight, Package, Wrench,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { products, services, categories } from '../data/appData';
import { toast } from 'sonner';

interface HomeScreenProps {
  onNavigate: (screen: any, data?: any) => void;
}

const heroSlides = [
  { id: 1, title: 'iPhone 15\nPro Max', sub: 'Latest Apple · 1TB', price: '₹1,39,900', bg: 'linear-gradient(135deg,#FF6B35,#F7931E)', img: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=70', productId: 1 },
  { id: 2, title: 'Toyota\nCorolla 2024', sub: 'Full Option · Low KM', price: '₹18,50,000', bg: 'linear-gradient(135deg,#138808,#00B712)', img: 'https://images.unsplash.com/photo-1618642624018-a370cbf3cd80?w=500&q=70', productId: 2 },
  { id: 3, title: 'MacBook\nPro M3', sub: 'Apple Silicon · 18GB', price: '₹2,49,900', bg: 'linear-gradient(135deg,#0D47A1,#1976D2)', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=70', productId: 3 },
];

function Countdown() {
  const [t, setT] = useState({ h: 5, m: 43, s: 21 });
  useEffect(() => {
    const id = setInterval(() => setT(p => {
      let { h, m, s } = p;
      s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) return { h: 5, m: 59, s: 59 };
      return { h, m, s };
    }), 1000);
    return () => clearInterval(id);
  }, []);
  const p = (n: number) => String(n).padStart(2, '0');
  return (
    <div className="flex items-center gap-1">
      {[p(t.h), p(t.m), p(t.s)].map((v, i) => (
        <span key={i} className="flex items-center gap-0.5">
          <span className="px-1.5 py-0.5 rounded-md text-xs font-bold tabular-nums" style={{ background: 'rgba(255,255,255,0.25)', color: '#fff', minWidth: 26, textAlign: 'center' }}>{v}</span>
          {i < 2 && <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 700, fontSize: 12 }}>:</span>}
        </span>
      ))}
    </div>
  );
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const { addItem, getCartCount } = useCart();
  const [favs, setFavs] = useState<number[]>([]);
  const [hero, setHero] = useState(0);
  const cartCount = getCartCount();

  useEffect(() => {
    const id = setInterval(() => setHero(h => (h + 1) % heroSlides.length), 4000);
    return () => clearInterval(id);
  }, []);

  const toggleFav = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavs(p => p.includes(id) ? p.filter(f => f !== id) : [...p, id]);
    toast.success(favs.includes(id) ? 'Removed from favorites' : 'Added to favorites');
  };

  const slide = heroSlides[hero];
  const flashDeals = products.filter(p => p.badge === 'Flash Deal' || p.originalPrice > p.price).slice(0, 5);
  const trending = products.slice(4, 12);
  const featuredServices = services.slice(0, 4);

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* ── Sticky Header ── */}
      <div className="sticky top-0 z-40 px-4 pt-14 pb-3 border-b" style={{ background: 'rgba(245,244,255,0.95)', backdropFilter: 'blur(20px)', borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.8px', color: 'var(--primary)' }}>ShopKaro</span>
              <span className="px-1.5 py-0.5 rounded-md text-xs font-bold" style={{ background: 'var(--primary)', color: '#fff' }}>IN</span>
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin style={{ width: 11, height: 11, color: 'var(--muted-foreground)' }} />
              <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>Mumbai, India</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate('notifications')} className="relative w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'var(--muted)' }}>
              <Bell style={{ width: 18, height: 18 }} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full border border-background" style={{ background: 'var(--accent)' }} />
            </button>
            <button onClick={() => onNavigate('cart')} className="relative w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: 'var(--muted)' }}>
              <ShoppingCart style={{ width: 18, height: 18 }} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'var(--accent)', color: '#fff' }}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        <button
          onClick={() => onNavigate('search')}
          className="w-full flex items-center gap-2 px-4 h-11 rounded-2xl"
          style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          <Search style={{ width: 16, height: 16, color: 'var(--muted-foreground)' }} />
          <span style={{ color: 'var(--muted-foreground)', fontSize: '14px' }}>Search products, services…</span>
        </button>
      </div>

      {/* ── Hero Banner ── */}
      <div className="px-4 mt-4">
        <div className="relative h-44 rounded-3xl overflow-hidden" style={{ boxShadow: 'var(--shadow-lg)' }}>
          <div className="absolute inset-0 transition-all duration-500" style={{ background: slide.bg }} />
          <img src={slide.img} alt="" className="absolute right-0 top-0 h-full w-2/5 object-cover opacity-35"
            style={{ maskImage: 'linear-gradient(to left, rgba(0,0,0,0.9) 0%, transparent 100%)' }} />
          <div className="absolute inset-0 p-5 flex flex-col justify-between">
            <span className="self-start px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: 'rgba(255,255,255,0.25)', color: '#fff' }}>
              {slide.id === 1 ? '📌 Featured' : slide.id === 2 ? '🔥 Top Seller' : '✨ Premium'}
            </span>
            <div>
              <h2 style={{ color: '#fff', fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px', lineHeight: 1.15, whiteSpace: 'pre-line' }}>
                {slide.title}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', marginTop: 3 }}>{slide.sub}</p>
              <div className="flex items-center justify-between mt-2.5">
                <span style={{ color: '#fff', fontSize: '19px', fontWeight: 800 }}>{slide.price}</span>
                <button
                  onClick={() => onNavigate('product-detail', { productId: slide.productId })}
                  className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold"
                  style={{ background: 'rgba(255,255,255,0.95)', color: 'var(--primary)' }}
                >
                  View <ArrowRight style={{ width: 12, height: 12 }} />
                </button>
              </div>
            </div>
          </div>
          {/* Dots */}
          <div className="absolute bottom-3 left-5 flex gap-1.5">
            {heroSlides.map((_, i) => (
              <button key={i} onClick={() => setHero(i)}
                className="h-1.5 rounded-full bg-white transition-all duration-300"
                style={{ width: i === hero ? 18 : 6, opacity: i === hero ? 1 : 0.45 }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Categories ── */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 style={{ fontSize: '17px', fontWeight: 700, letterSpacing: '-0.3px' }}>Categories</h2>
          <button onClick={() => onNavigate('explore')} className="flex items-center gap-0.5 text-xs font-semibold" style={{ color: 'var(--primary)' }}>
            All <ChevronRight style={{ width: 14, height: 14 }} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => onNavigate('explore')}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl"
              style={{ background: cat.bg, minWidth: 72 }}
            >
              <span style={{ fontSize: '22px' }}>{cat.emoji}</span>
              <span style={{ fontSize: '11px', fontWeight: 600, color: cat.color, whiteSpace: 'nowrap' }}>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Flash Deals ── */}
      <div className="mt-6">
        <div className="mx-4 rounded-2xl px-4 py-3 mb-3 flex items-center justify-between" style={{ background: 'linear-gradient(135deg,#FF5A5F,#FF8B8B)' }}>
          <div className="flex items-center gap-2">
            <Zap style={{ width: 18, height: 18, color: '#FFD700', fill: '#FFD700' }} />
            <div>
              <p style={{ color: '#fff', fontWeight: 800, fontSize: '14px' }}>Flash Deals</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>Ends in</p>
            </div>
            <Countdown />
          </div>
          <button onClick={() => onNavigate('explore')} style={{ color: 'rgba(255,255,255,0.9)', fontSize: '12px', fontWeight: 600 }}>See all →</button>
        </div>
        <div className="flex gap-3 px-4 overflow-x-auto pb-1 scrollbar-hide">
          {flashDeals.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate('product-detail', { productId: item.id })}
              className="flex-shrink-0 w-44 rounded-2xl overflow-hidden text-left"
              style={{ background: 'var(--card)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--border)' }}
            >
              <div className="relative h-36">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(0,0,0,0.45) 0%,transparent 55%)' }} />
                <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md text-xs font-bold" style={{ background: 'var(--accent)', color: '#fff' }}>
                  -{Math.round((1 - item.price / item.originalPrice) * 100)}%
                </span>
                <button onClick={e => toggleFav(item.id, e)} className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.9)' }}>
                  <Heart style={{ width: 12, height: 12, color: favs.includes(item.id) ? '#FF5A5F' : '#888', fill: favs.includes(item.id) ? '#FF5A5F' : 'transparent' }} />
                </button>
                <div className="absolute bottom-1.5 left-2 flex items-center gap-1">
                  <Star style={{ width: 10, height: 10, color: '#FFD700', fill: '#FFD700' }} />
                  <span style={{ fontSize: '10px', color: '#fff', fontWeight: 700 }}>{item.rating}</span>
                </div>
              </div>
              <div className="p-2.5">
                <p style={{ fontSize: '12px', fontWeight: 600, lineHeight: 1.3 }} className="line-clamp-2 mb-1">{item.title}</p>
                <p style={{ fontSize: '14px', fontWeight: 800, color: 'var(--primary)' }}>{item.price.toLocaleString()} ₹</p>
                <p style={{ fontSize: '10px', color: 'var(--muted-foreground)', textDecoration: 'line-through' }}>{item.originalPrice.toLocaleString()} ₹</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Services ── */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="flex items-center gap-1.5" style={{ fontSize: '17px', fontWeight: 700, letterSpacing: '-0.3px' }}>
            <Wrench style={{ width: 16, height: 16, color: 'var(--primary)' }} />
            Top Services
          </h2>
          <button onClick={() => onNavigate('services')} className="flex items-center gap-0.5 text-xs font-semibold" style={{ color: 'var(--primary)' }}>
            All <ChevronRight style={{ width: 14, height: 14 }} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
          {featuredServices.map(svc => (
            <button
              key={svc.id}
              onClick={() => onNavigate('services')}
              className="flex-shrink-0 w-48 rounded-2xl overflow-hidden text-left"
              style={{ background: 'var(--card)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--border)' }}
            >
              <div className="relative h-28">
                <img src={svc.image} alt={svc.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top,rgba(0,0,0,0.5) 0%,transparent 60%)' }} />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: 'var(--primary)', color: '#fff' }}>{svc.badge}</span>
                <div className="absolute bottom-2 left-2 flex items-center gap-1">
                  <Star style={{ width: 10, height: 10, color: '#FFD700', fill: '#FFD700' }} />
                  <span style={{ fontSize: '11px', color: '#fff', fontWeight: 700 }}>{svc.rating}</span>
                </div>
              </div>
              <div className="p-3">
                <p style={{ fontSize: '13px', fontWeight: 600, lineHeight: 1.3 }} className="line-clamp-2 mb-1">{svc.title}</p>
                <div className="flex items-center justify-between">
                  <p style={{ fontSize: '13px', fontWeight: 800, color: 'var(--primary)' }}>{svc.price.toLocaleString()} ₹</p>
                  <p style={{ fontSize: '10px', color: 'var(--muted-foreground)' }}>{svc.priceUnit}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Trending Now ── */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="flex items-center gap-1.5" style={{ fontSize: '17px', fontWeight: 700, letterSpacing: '-0.3px' }}>
            <TrendingUp style={{ width: 16, height: 16, color: 'var(--primary)' }} />
            Trending Now
          </h2>
          <button onClick={() => onNavigate('explore')} style={{ color: 'var(--primary)', fontSize: '12px', fontWeight: 600 }}>View All</button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {trending.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate('product-detail', { productId: item.id })}
              className="rounded-2xl overflow-hidden text-left"
              style={{ background: 'var(--card)', boxShadow: 'var(--shadow-card)', border: '1px solid var(--border)' }}
            >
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
                  <span style={{ fontSize: '11px', color: '#fff', fontWeight: 700 }}>{item.rating}</span>
                </div>
              </div>
              <div className="p-2.5">
                <div className="flex items-center gap-1 mb-0.5">
                  <span style={{ fontSize: '10px', color: 'var(--muted-foreground)' }}>{item.seller.name}</span>
                  {item.seller.verified && <BadgeCheck style={{ width: 10, height: 10, color: 'var(--secondary)' }} />}
                </div>
                <p style={{ fontSize: '12px', fontWeight: 600, lineHeight: 1.3 }} className="line-clamp-2 mb-1.5">{item.title}</p>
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
      </div>

      {/* ── Post Your Ad CTA ── */}
      <div className="mx-4 mt-6 rounded-2xl p-5 flex items-center gap-4" style={{ background: 'var(--gradient-primary)' }}>
        <div className="flex-1">
          <p style={{ color: '#fff', fontWeight: 800, fontSize: '16px', letterSpacing: '-0.3px' }}>Sell Your Products</p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px', marginTop: 3 }}>Post free listings and reach millions of buyers</p>
        </div>
        <button
          onClick={() => onNavigate('auth')}
          className="px-4 py-2.5 rounded-xl font-bold text-sm flex-shrink-0"
          style={{ background: '#fff', color: 'var(--primary)' }}
        >
          Post Ad
        </button>
      </div>

      {/* ── Trust Section ── */}
      <div className="mx-4 mt-6 mb-4 rounded-2xl p-4" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
        <p style={{ fontSize: '13px', fontWeight: 700, marginBottom: 12 }}>Why ShopKaro?</p>
        <div className="grid grid-cols-3 gap-3">
          {[{ icon: Shield, label: 'Buyer Protection', color: 'var(--primary)' }, { icon: BadgeCheck, label: 'Verified Sellers', color: 'var(--secondary)' }, { icon: Clock, label: 'Fast Delivery', color: '#FF9F43' }].map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex flex-col items-center gap-1.5 text-center">
              <div className="w-9 h-9 rounded-2xl flex items-center justify-center" style={{ background: `${color}15` }}>
                <Icon style={{ width: 18, height: 18, color }} />
              </div>
              <span style={{ fontSize: '10px', fontWeight: 600, lineHeight: 1.3 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
