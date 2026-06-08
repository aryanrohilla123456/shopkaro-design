import { useEffect, useState } from 'react';

export default function SplashScreen() {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 100); }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #F7931E 50%, #FFA500 100%)' }}>
      {/* Background orbs */}
      <div className="absolute top-24 -left-20 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)' }} />
      <div className="absolute bottom-32 -right-24 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)' }} />

      {/* Logo */}
      <div style={{ opacity: show ? 1 : 0, transform: show ? 'scale(1) translateY(0)' : 'scale(0.8) translateY(20px)', transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
        <div className="w-32 h-32 rounded-[2.5rem] flex items-center justify-center shadow-2xl"
          style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 24px 60px rgba(0,0,0,0.25), 0 0 0 2px rgba(255,255,255,0.3)' }}>
          <div className="flex flex-col items-center">
            <span style={{ fontSize: '30px', fontWeight: 900, letterSpacing: '-1px', background: 'linear-gradient(135deg, #FF6B35, #F7931E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SK</span>
            <div className="w-10 h-0.5 rounded-full mt-0.5" style={{ background: 'linear-gradient(135deg, #FF6B35, #F7931E)' }} />
          </div>
        </div>
      </div>

      <div style={{ opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.6s 0.3s ease' }}>
        <h1 className="text-center mt-8" style={{ fontSize: '52px', fontWeight: 900, color: '#fff', letterSpacing: '-2px', textShadow: '0 2px 20px rgba(0,0,0,0.15)' }}>ShopKaro</h1>
        <p className="text-center mt-2" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px' }}>India's Premier Marketplace</p>
      </div>

      <div className="flex gap-3 mt-6" style={{ opacity: show ? 1 : 0, transition: 'opacity 0.6s 0.6s ease' }}>
        {['Buy', 'Sell', 'Connect'].map(w => (
          <span key={w} className="px-4 py-1.5 rounded-full text-sm" style={{ background: 'rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.9)', border: '1px solid rgba(255,255,255,0.25)' }}>{w}</span>
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-16 w-40 h-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }}>
        <div className="h-full rounded-full" style={{ background: 'rgba(255,255,255,0.9)', width: show ? '100%' : '0%', transition: 'width 1.8s 0.4s ease-in-out' }} />
      </div>
    </div>
  );
}
