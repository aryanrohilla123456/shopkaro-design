import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = [
  { emoji: '🛍️', title: 'Welcome to\nShopKaro', desc: "India's premier marketplace for buying and selling products & services with confidence.", gradient: ['#FF6B35', '#F7931E', '#FFA500'], btn: '#FF6B35' },
  { emoji: '📦', title: 'Buy & Sell\nAnything', desc: 'From electronics to vehicles, fashion to furniture — discover millions of listings across India.', gradient: ['#138808', '#00B712', '#34D399'], btn: '#00B712' },
  { emoji: '💬', title: 'Chat with\nSellers', desc: 'Negotiate prices, ask questions, and build trust through real-time encrypted messaging.', gradient: ['#7c1d1d', '#FF5A5F', '#FCA5A5'], btn: '#FF5A5F' },
  { emoji: '🛡️', title: 'Safe &\nSecure', desc: 'Escrow payments, verified sellers, and 24/7 buyer protection for every transaction.', gradient: ['#0D47A1', '#1976D2', '#42A5F5'], btn: '#1976D2' },
];

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [i, setI] = useState(0);
  const slide = slides[i];
  const isLast = i === slides.length - 1;

  const next = () => isLast ? onComplete() : setI(n => n + 1);

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: `linear-gradient(160deg, ${slide.gradient[0]}, ${slide.gradient[1]} 50%, ${slide.gradient[2]})`, transition: 'background 0.5s ease' }}>
      {/* Skip */}
      <button onClick={onComplete} className="absolute top-14 right-5 z-10 px-4 py-2 rounded-full text-sm"
        style={{ background: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.9)' }}>
        Skip
      </button>

      {/* Illustration */}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-36 h-36 rounded-[2.5rem] mx-auto flex items-center justify-center shadow-2xl"
            style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 24px 60px rgba(0,0,0,0.25)' }}>
            <span style={{ fontSize: '64px' }}>{slide.emoji}</span>
          </div>
        </div>
      </div>

      {/* Content card */}
      <div className="rounded-t-[2.5rem] px-8 pt-8 pb-12" style={{ background: 'rgba(255,255,255,0.97)', boxShadow: '0 -8px 40px rgba(0,0,0,0.12)' }}>
        {/* Dots */}
        <div className="flex gap-2 mb-6">
          {slides.map((_, idx) => (
            <div key={idx} className="h-2 rounded-full" style={{ width: idx === i ? 24 : 8, background: idx === i ? slide.btn : '#E4E2F8', transition: 'width 0.3s, background 0.3s' }} />
          ))}
        </div>

        <h2 style={{ fontSize: '32px', fontWeight: 900, letterSpacing: '-1.5px', color: '#0F0E17', whiteSpace: 'pre-line', lineHeight: 1.15, marginBottom: 12 }}>{slide.title}</h2>
        <p style={{ fontSize: '14px', lineHeight: 1.65, color: '#7B7A8E', marginBottom: 28 }}>{slide.desc}</p>

        <div className="flex items-center justify-between">
          <button onClick={onComplete} style={{ color: '#7B7A8E', fontSize: '14px' }}>Skip for now</button>
          <button onClick={next}
            className="flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${slide.gradient[1]}, ${slide.gradient[2]})`, boxShadow: `0 8px 24px ${slide.btn}60` }}>
            {isLast ? <><Check style={{ width: 16, height: 16 }} /> Get Started</> : <>Next <ArrowRight style={{ width: 16, height: 16 }} /></>}
          </button>
        </div>
      </div>
    </div>
  );
}
