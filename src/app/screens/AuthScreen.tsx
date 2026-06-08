import { useState } from 'react';
import { Eye, EyeOff, Phone, Lock, User, Mail, ArrowLeft, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

interface AuthScreenProps {
  onNavigate: (screen: any, data?: any) => void;
  onBack: () => void;
}

export default function AuthScreen({ onNavigate, onBack }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '' });

  const handleSubmit = () => {
    if (!form.phone || !form.password) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(mode === 'login' ? 'Welcome back!' : 'Account created!');
      onNavigate('home');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div
        className="pt-16 pb-10 px-6 flex flex-col items-center"
        style={{ background: 'var(--gradient-primary)' }}
      >
        <button
          onClick={onBack}
          className="self-start mb-6 w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.2)' }}
        >
          <ArrowLeft style={{ width: 18, height: 18, color: '#fff' }} />
        </button>
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white mb-4 shadow-lg">
          <ShoppingBag style={{ width: 32, height: 32, color: '#FF6B35' }} />
        </div>
        <h1 style={{ color: '#fff', fontSize: '24px', fontWeight: 800, letterSpacing: '-0.5px' }}>ShopKaro</h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginTop: 4 }}>
          {mode === 'login' ? 'Welcome back!' : 'Create your account'}
        </p>
      </div>

      {/* Form Card */}
      <div className="flex-1 -mt-6 rounded-t-3xl bg-background px-6 pt-8 pb-10">
        {/* Tabs */}
        <div className="flex rounded-2xl p-1 mb-8" style={{ background: 'var(--muted)' }}>
          {(['login', 'register'] as const).map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              style={{
                background: mode === m ? 'var(--card)' : 'transparent',
                color: mode === m ? 'var(--primary)' : 'var(--muted-foreground)',
                boxShadow: mode === m ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {m === 'login' ? 'Sign In' : 'Register'}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {mode === 'register' && (
            <div>
              <label className="text-sm font-semibold mb-1.5 block" style={{ color: 'var(--foreground)' }}>Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--muted-foreground)' }} />
                <input
                  placeholder="Rahul Sharma"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm outline-none"
                  style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)' }}
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-semibold mb-1.5 block" style={{ color: 'var(--foreground)' }}>Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--muted-foreground)' }} />
              <input
                placeholder="+91 98765 43210"
                type="tel"
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm outline-none"
                style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)' }}
              />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="text-sm font-semibold mb-1.5 block" style={{ color: 'var(--foreground)' }}>Email (Optional)</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--muted-foreground)' }} />
                <input
                  placeholder="email@example.com"
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm outline-none"
                  style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)' }}
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-semibold mb-1.5 block" style={{ color: 'var(--foreground)' }}>Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--muted-foreground)' }} />
              <input
                placeholder="••••••••"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="w-full pl-11 pr-11 py-3.5 rounded-2xl text-sm outline-none"
                style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)' }}
              />
              <button
                onClick={() => setShowPassword(s => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                {showPassword
                  ? <EyeOff style={{ width: 16, height: 16, color: 'var(--muted-foreground)' }} />
                  : <Eye style={{ width: 16, height: 16, color: 'var(--muted-foreground)' }} />
                }
              </button>
            </div>
            {mode === 'login' && (
              <button className="mt-2 text-xs font-semibold" style={{ color: 'var(--primary)' }}>
                Forgot Password?
              </button>
            )}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full mt-8 py-4 rounded-2xl font-bold text-white text-base"
          style={{ background: loading ? 'var(--muted-foreground)' : 'var(--gradient-primary)', transition: 'background 0.2s' }}
        >
          {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>

        {/* Social */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          <span style={{ color: 'var(--muted-foreground)', fontSize: '12px' }}>or continue with</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {['Google', 'Phone OTP'].map(p => (
            <button
              key={p}
              onClick={() => toast.info(`${p} login coming soon`)}
              className="py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2"
              style={{ border: '1.5px solid var(--border)', color: 'var(--foreground)', background: 'var(--card)' }}
            >
              {p === 'Google' ? '🔵' : '📱'} {p}
            </button>
          ))}
        </div>

        <p className="text-center mt-6 text-sm" style={{ color: 'var(--muted-foreground)' }}>
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            style={{ color: 'var(--primary)', fontWeight: 700 }}
          >
            {mode === 'login' ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}
