import { useState } from 'react';
import { ChevronLeft, MapPin, User, Home as HomeIcon, CheckCircle2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface CheckoutScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

const DELIVERY_FEE = 40;
const SERVICE_FEE = 10;

const STATES = [
  'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Gujarat',
  'Rajasthan', 'Uttar Pradesh', 'West Bengal', 'Telangana', 'Kerala',
  'Punjab', 'Haryana', 'Madhya Pradesh', 'Bihar', 'Odisha',
  'Andhra Pradesh', 'Assam', 'Jharkhand', 'Chhattisgarh', 'Uttarakhand',
];

export default function CheckoutScreen({ onNavigate }: CheckoutScreenProps) {
  const { getCartTotal, cart } = useCart();
  const [deliveryMethod, setDeliveryMethod] = useState<'home' | 'pickup'>('home');
  const [form, setForm] = useState({
    name: '', phone: '', address: '', state: 'Maharashtra', district: '', notes: '',
  });

  const deliveryFee = deliveryMethod === 'home' ? DELIVERY_FEE : 0;
  const total = getCartTotal() + deliveryFee + SERVICE_FEE;

  const steps = ['Cart', 'Checkout', 'Payment', 'Done'];

  return (
    <div className="bg-background" style={{ minHeight: '100%' }}>
      {/* Sticky Header */}
      <div
        className="sticky top-0 z-20 flex items-center gap-3 px-4 pb-3"
        style={{
          paddingTop: '58px',
          background: 'rgba(245,244,255,0.92)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <button
          onClick={() => onNavigate('cart')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'var(--muted)' }}
        >
          <ChevronLeft style={{ width: 20, height: 20 }} />
        </button>
        <h1 style={{ fontSize: '17px', fontWeight: 700 }}>Checkout</h1>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center px-4 py-3">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center" style={{ flex: i < steps.length - 1 ? 1 : 'none' }}>
            <div className="flex flex-col items-center">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{
                  background: i <= 1 ? 'var(--primary)' : 'var(--muted)',
                  color: i <= 1 ? '#fff' : 'var(--muted-foreground)',
                  fontSize: '10px', fontWeight: 700,
                }}
              >
                {i < 1 ? <CheckCircle2 style={{ width: 14, height: 14 }} /> : i === 1 ? '2' : i + 1}
              </div>
              <span style={{ fontSize: '9px', color: i <= 1 ? 'var(--primary)' : 'var(--muted-foreground)', fontWeight: 600, marginTop: 2 }}>
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className="flex-1 h-px mx-1 mb-3"
                style={{ background: i < 1 ? 'var(--primary)' : 'var(--border)' }}
              />
            )}
          </div>
        ))}
      </div>

      <div className="px-4 pb-4 space-y-4">
        {/* Contact Info */}
        <div
          className="rounded-2xl p-4"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--primary)' }}
            >
              <User style={{ width: 14, height: 14, color: '#fff' }} />
            </div>
            <span style={{ fontSize: '14px', fontWeight: 700 }}>Contact Information</span>
          </div>
          <div className="space-y-3">
            <div>
              <label
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--foreground)', marginBottom: 4, display: 'block' }}
              >
                Full Name
              </label>
              <input
                placeholder="Rahul Sharma"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl outline-none"
                style={{
                  background: 'var(--muted)',
                  border: '1.5px solid var(--border)',
                  color: 'var(--foreground)',
                  fontSize: '13px',
                }}
              />
            </div>
            <div>
              <label
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--foreground)', marginBottom: 4, display: 'block' }}
              >
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl outline-none"
                style={{
                  background: 'var(--muted)',
                  border: '1.5px solid var(--border)',
                  color: 'var(--foreground)',
                  fontSize: '13px',
                }}
              />
            </div>
          </div>
        </div>

        {/* Delivery Method */}
        <div
          className="rounded-2xl p-4"
          style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--secondary)' }}
            >
              <MapPin style={{ width: 14, height: 14, color: '#fff' }} />
            </div>
            <span style={{ fontSize: '14px', fontWeight: 700 }}>Delivery Method</span>
          </div>
          <div className="space-y-2">
            {[
              { id: 'home' as const, label: 'Home Delivery', sublabel: '2-3 business days', fee: `₹${DELIVERY_FEE.toLocaleString()}` },
              { id: 'pickup' as const, label: 'Store Pickup', sublabel: 'Available tomorrow', fee: 'Free' },
            ].map(opt => (
              <button
                key={opt.id}
                onClick={() => setDeliveryMethod(opt.id)}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-left"
                style={{
                  background: deliveryMethod === opt.id ? 'var(--primary)' : 'var(--muted)',
                  border: `1.5px solid ${deliveryMethod === opt.id ? 'var(--primary)' : 'var(--border)'}`,
                  transition: 'all 0.15s',
                }}
              >
                <div
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                  style={{
                    borderColor: deliveryMethod === opt.id ? '#fff' : 'var(--muted-foreground)',
                    background: deliveryMethod === opt.id ? '#fff' : 'transparent',
                  }}
                >
                  {deliveryMethod === opt.id && (
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--primary)' }} />
                  )}
                </div>
                <div className="flex-1">
                  <p style={{
                    fontSize: '13px', fontWeight: 700,
                    color: deliveryMethod === opt.id ? '#fff' : 'var(--foreground)',
                  }}>
                    {opt.label}
                  </p>
                  <p style={{
                    fontSize: '11px',
                    color: deliveryMethod === opt.id ? 'rgba(255,255,255,0.7)' : 'var(--muted-foreground)',
                  }}>
                    {opt.sublabel}
                  </p>
                </div>
                <span style={{
                  fontSize: '13px', fontWeight: 700,
                  color: deliveryMethod === opt.id ? '#fff' : opt.id === 'pickup' ? 'var(--secondary)' : 'var(--foreground)',
                }}>
                  {opt.fee}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Delivery Address */}
        {deliveryMethod === 'home' && (
          <div
            className="rounded-2xl p-4"
            style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-7 h-7 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--accent)' }}
              >
                <HomeIcon style={{ width: 14, height: 14, color: '#fff' }} />
              </div>
              <span style={{ fontSize: '14px', fontWeight: 700 }}>Delivery Address</span>
            </div>
            <div className="space-y-3">
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>State</label>
                <select
                  value={form.state}
                  onChange={e => setForm(f => ({ ...f, state: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl outline-none"
                  style={{
                    background: 'var(--muted)',
                    border: '1.5px solid var(--border)',
                    color: 'var(--foreground)',
                    fontSize: '13px',
                  }}
                >
                  {STATES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>City</label>
                <input
                  placeholder="Mumbai"
                  value={form.district}
                  onChange={e => setForm(f => ({ ...f, district: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl outline-none"
                  style={{
                    background: 'var(--muted)',
                    border: '1.5px solid var(--border)',
                    color: 'var(--foreground)',
                    fontSize: '13px',
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>Street Address</label>
                <input
                  placeholder="House #, Street Name"
                  value={form.address}
                  onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl outline-none"
                  style={{
                    background: 'var(--muted)',
                    border: '1.5px solid var(--border)',
                    color: 'var(--foreground)',
                    fontSize: '13px',
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>Notes (Optional)</label>
                <input
                  placeholder="Landmark or additional instructions..."
                  value={form.notes}
                  onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl outline-none"
                  style={{
                    background: 'var(--muted)',
                    border: '1.5px solid var(--border)',
                    color: 'var(--foreground)',
                    fontSize: '13px',
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Order Summary */}
        <div
          className="rounded-2xl p-4"
          style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          <h3 style={{ fontSize: '14px', fontWeight: 700, marginBottom: 12 }}>Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>Items ({cart.length})</span>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>₹{getCartTotal().toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>Delivery</span>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>
                {deliveryMethod === 'pickup' ? (
                  <span style={{ color: 'var(--secondary)' }}>Free</span>
                ) : `₹${DELIVERY_FEE.toLocaleString()}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>Service Fee</span>
              <span style={{ fontSize: '13px', fontWeight: 600 }}>₹{SERVICE_FEE.toLocaleString()}</span>
            </div>
            <div
              className="flex justify-between pt-2"
              style={{ borderTop: '1px solid var(--border)' }}
            >
              <span style={{ fontSize: '14px', fontWeight: 700 }}>Total</span>
              <span style={{ fontSize: '17px', fontWeight: 800, color: 'var(--primary)' }}>
                ₹{total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Button - sticky */}
      <div
        className="sticky bottom-0 z-20 px-4 py-3"
        style={{
          background: 'rgba(245,244,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <button
          onClick={() => onNavigate('payment', { amount: total })}
          className="w-full py-3.5 rounded-2xl"
          style={{ background: 'var(--gradient-primary)', color: '#fff', fontWeight: 700, fontSize: '14px' }}
        >
          Continue to Payment · ₹{total.toLocaleString()}
        </button>
      </div>
    </div>
  );
}
