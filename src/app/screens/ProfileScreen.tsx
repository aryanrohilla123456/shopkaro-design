import { useState } from 'react';
import { ShoppingBag, Package, Heart, Bell, Settings, LogOut, ChevronRight, Star, MapPin, BadgeCheck, Edit, Shield, HelpCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ProfileScreenProps {
  onNavigate: (screen: any, data?: any) => void;
}

const stats = [
  { label: 'Orders', value: '12', icon: ShoppingBag, screen: 'orders' },
  { label: 'Listings', value: '5', icon: Package, screen: 'explore' },
  { label: 'Reviews', value: '4.9★', icon: Star, screen: 'explore' },
];

const menuItems = [
  { id: 'orders', icon: ShoppingBag, label: 'My Orders', sub: '3 active orders', color: '#5B4CDB' },
  { id: 'explore', icon: Package, label: 'My Listings', sub: '5 active listings', color: '#00C2A0' },
  { id: 'favorites', icon: Heart, label: 'Favorites', sub: '18 saved items', color: '#FF5A5F' },
  { id: 'notifications', icon: Bell, label: 'Notifications', sub: '5 new alerts', color: '#FF9F43' },
  { id: 'messages', icon: Shield, label: 'Buyer Protection', sub: 'Escrow & secure payments', color: '#4CAF50' },
  { id: 'settings', icon: Settings, label: 'Settings', sub: 'Preferences & privacy', color: '#9B59B6' },
  { id: 'auth', icon: HelpCircle, label: 'Help & Support', sub: '24/7 customer support', color: '#546E7A' },
];

export default function ProfileScreen({ onNavigate }: ProfileScreenProps) {
  const [loggedIn, setLoggedIn] = useState(true);

  const handleLogout = () => {
    toast.success('Logged out successfully');
    setLoggedIn(false);
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 pb-28">
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ background: 'var(--muted)' }}>
          <span style={{ fontSize: '48px' }}>👤</span>
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 800, marginBottom: 8 }}>Join ShopKaro</h2>
        <p style={{ fontSize: '14px', color: 'var(--muted-foreground)', textAlign: 'center', marginBottom: 24 }}>Sign in to access your profile, orders, and more</p>
        <button onClick={() => onNavigate('auth')} className="w-full py-4 rounded-2xl font-bold text-white" style={{ background: 'var(--gradient-primary)' }}>Sign In / Register</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-28">
      {/* Header */}
      <div className="px-4 pt-14 pb-6" style={{ background: 'var(--gradient-primary)' }}>
        <div className="flex items-start justify-between mb-6">
          <h1 style={{ color: '#fff', fontSize: '20px', fontWeight: 800 }}>My Profile</h1>
          <button onClick={() => onNavigate('settings')} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
            <Edit style={{ width: 16, height: 16, color: '#fff' }} />
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-18 h-18 rounded-full flex items-center justify-center text-3xl" style={{ width: 72, height: 72, background: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.5)' }}>👨‍💼</div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: '#FFD700', border: '2px solid #fff' }}>
              <BadgeCheck style={{ width: 12, height: 12, color: '#fff' }} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 style={{ color: '#fff', fontSize: '20px', fontWeight: 800 }}>Rahul Sharma</h2>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px' }}>+91 98765 43210</p>
            <div className="flex items-center gap-1 mt-1">
              <MapPin style={{ width: 11, height: 11, color: 'rgba(255,255,255,0.7)' }} />
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>Mumbai, India</p>
            </div>
          </div>
        </div>
        {/* Stats */}
        <div className="flex gap-3 mt-6">
          {stats.map(s => (
            <button key={s.label} onClick={() => onNavigate(s.screen as any)} className="flex-1 py-3 rounded-2xl text-center" style={{ background: 'rgba(255,255,255,0.15)' }}>
              <p style={{ color: '#fff', fontSize: '18px', fontWeight: 800 }}>{s.value}</p>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '11px' }}>{s.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Verification banner */}
      <div className="mx-4 mt-4 p-4 rounded-2xl flex items-center gap-3" style={{ background: 'rgba(0,194,160,0.1)', border: '1px solid rgba(0,194,160,0.25)' }}>
        <BadgeCheck style={{ width: 22, height: 22, color: 'var(--secondary)', flexShrink: 0 }} />
        <div>
          <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--secondary)' }}>Verified Seller</p>
          <p style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>ID verified · Phone verified · Rating 4.9</p>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Star style={{ width: 12, height: 12, color: '#FFD700', fill: '#FFD700' }} />
          <span style={{ fontSize: '13px', fontWeight: 700 }}>4.9</span>
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 mt-4 space-y-2">
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <button key={item.id} onClick={() => onNavigate(item.id as any)}
              className="w-full flex items-center gap-3 p-4 rounded-2xl text-left"
              style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-xs)' }}>
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18` }}>
                <Icon style={{ width: 18, height: 18, color: item.color }} />
              </div>
              <div className="flex-1">
                <p style={{ fontSize: '14px', fontWeight: 600 }}>{item.label}</p>
                <p style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{item.sub}</p>
              </div>
              <ChevronRight style={{ width: 16, height: 16, color: 'var(--muted-foreground)' }} />
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <div className="px-4 mt-4 pb-6">
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl"
          style={{ background: 'rgba(255,90,95,0.08)', border: '1px solid rgba(255,90,95,0.2)', color: '#FF5A5F' }}>
          <LogOut style={{ width: 18, height: 18 }} />
          <span style={{ fontWeight: 700, fontSize: '14px' }}>Log Out</span>
        </button>
        <p className="text-center mt-4" style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>ShopKaro v2.0.0 · India's Premier Marketplace</p>
      </div>
    </div>
  );
}
