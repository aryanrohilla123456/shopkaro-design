import { useState } from 'react';
import { ChevronLeft, CheckCircle2, Shield, Lock } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';

interface PaymentScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  amount?: number;
}

const paymentMethods = [
  {
    id: 'upi',
    name: 'UPI',
    emoji: '💳',
    description: 'Google Pay, PhonePe, Paytm',
    color: '#00B712',
    type: 'upi',
  },
  {
    id: 'paytm',
    name: 'Paytm',
    emoji: '📱',
    description: 'Paytm wallet & UPI',
    color: '#00B9F5',
    type: 'wallet',
  },
  {
    id: 'phonepe',
    name: 'PhonePe',
    emoji: '📲',
    description: 'PhonePe UPI payments',
    color: '#5F259F',
    type: 'upi',
  },
  {
    id: 'googlepay',
    name: 'Google Pay',
    emoji: '💰',
    description: 'Google Pay UPI',
    color: '#4285F4',
    type: 'upi',
  },
  {
    id: 'netbanking',
    name: 'Net Banking',
    emoji: '🏦',
    description: 'All major banks',
    color: '#FF6B35',
    type: 'bank',
  },
  {
    id: 'card',
    name: 'Credit/Debit Card',
    emoji: '💳',
    description: 'Visa, Mastercard, RuPay',
    color: '#1976D2',
    type: 'card',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    emoji: '💵',
    description: 'Pay when you receive',
    color: '#43A047',
    type: 'cod',
  },
];

export default function PaymentScreen({ onNavigate, amount = 5299 }: PaymentScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { clearCart } = useCart();

  const selected = paymentMethods.find(m => m.id === selectedMethod);

  const handlePay = async () => {
    if (!selectedMethod) {
      toast.error('Please select a payment method');
      return;
    }
    setIsProcessing(true);
    await new Promise(r => setTimeout(r, 2200));
    setIsProcessing(false);
    clearCart();
    toast.success('Payment successful!');
    onNavigate('order-success');
  };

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
          onClick={() => onNavigate('checkout')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'var(--muted)' }}
        >
          <ChevronLeft style={{ width: 20, height: 20 }} />
        </button>
        <div>
          <h1 style={{ fontSize: '17px', fontWeight: 700 }}>Payment</h1>
          <p style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>Secure checkout</p>
        </div>
        <div className="ml-auto flex items-center gap-1" style={{ color: 'var(--secondary)' }}>
          <Lock style={{ width: 12, height: 12 }} />
          <span style={{ fontSize: '11px', fontWeight: 600 }}>Encrypted</span>
        </div>
      </div>

      <div className="px-4 pt-4 pb-4 space-y-4">
        {/* Amount Card */}
        <div
          className="p-4 rounded-2xl text-center"
          style={{ background: 'var(--gradient-primary)' }}
        >
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)', marginBottom: 4 }}>
            Total Amount to Pay
          </p>
          <p style={{ fontSize: '30px', fontWeight: 900, color: '#fff', letterSpacing: '-0.5px' }}>
            ₹{amount.toLocaleString()}
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <Shield style={{ width: 12, height: 12, color: 'rgba(255,255,255,0.75)' }} />
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.75)' }}>
              Protected by ShopKaro Escrow
            </span>
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <h2 style={{ fontSize: '14px', fontWeight: 700, marginBottom: 10 }}>
            Choose Payment Method
          </h2>
          <div className="space-y-2">
            {paymentMethods.map(method => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className="w-full flex items-center gap-3 p-3 rounded-2xl text-left"
                style={{
                  background: selectedMethod === method.id ? `${method.color}18` : 'var(--card)',
                  border: `1.5px solid ${selectedMethod === method.id ? method.color : 'var(--border)'}`,
                  transition: 'all 0.15s',
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${method.color}18` }}
                >
                  {method.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--foreground)' }}>
                    {method.name}
                  </p>
                  <p style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>
                    {method.description}
                  </p>
                </div>
                <div
                  className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                  style={{
                    borderColor: selectedMethod === method.id ? method.color : 'var(--muted-foreground)',
                    background: selectedMethod === method.id ? method.color : 'transparent',
                  }}
                >
                  {selectedMethod === method.id && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Payment Form */}
        {selectedMethod && selected && (
          <div
            className="rounded-2xl p-4"
            style={{ background: 'var(--card)', border: `1.5px solid ${selected.color}40` }}
          >
            <h3 style={{ fontSize: '13px', fontWeight: 700, marginBottom: 12 }}>
              {selected.name} Details
            </h3>

            {['upi', 'phonepe', 'googlepay'].includes(selectedMethod) && (
              <div className="space-y-3">
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>
                    UPI ID
                  </label>
                  <input
                    type="text"
                    placeholder="yourname@paytm"
                    className="w-full px-3 py-2.5 rounded-xl outline-none"
                    style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>
                    Verify UPI PIN
                  </label>
                  <input
                    type="password"
                    placeholder="Enter UPI PIN"
                    className="w-full px-3 py-2.5 rounded-xl outline-none"
                    style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                  />
                </div>
              </div>
            )}

            {selectedMethod === 'paytm' && (
              <div className="space-y-3">
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>Paytm Mobile Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2.5 rounded-xl outline-none"
                    style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>Paytm PIN</label>
                  <input
                    type="password"
                    placeholder="Enter 4-digit PIN"
                    className="w-full px-3 py-2.5 rounded-xl outline-none"
                    style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                  />
                </div>
              </div>
            )}

            {selectedMethod === 'netbanking' && (
              <div className="space-y-3">
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>Select Your Bank</label>
                  <select
                    className="w-full px-3 py-2.5 rounded-xl outline-none"
                    style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                  >
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>State Bank of India</option>
                    <option>Axis Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
              </div>
            )}

            {selectedMethod === 'cod' && (
              <div className="space-y-3">
                <div className="p-3 rounded-xl" style={{ background: 'var(--muted)' }}>
                  <p style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>
                    Pay in cash when your order is delivered to your doorstep.
                  </p>
                </div>
              </div>
            )}

            {selectedMethod === 'card' && (
              <div className="space-y-3">
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>Card Number</label>
                  <input
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-3 py-2.5 rounded-xl outline-none"
                    style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>Expiry</label>
                    <input
                      placeholder="MM/YY"
                      className="w-full px-3 py-2.5 rounded-xl outline-none"
                      style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>CVV</label>
                    <input
                      type="password"
                      placeholder="123"
                      className="w-full px-3 py-2.5 rounded-xl outline-none"
                      style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, marginBottom: 4, display: 'block' }}>Cardholder Name</label>
                  <input
                    placeholder="RAHUL SHARMA"
                    className="w-full px-3 py-2.5 rounded-xl outline-none"
                    style={{ background: 'var(--muted)', border: '1.5px solid var(--border)', color: 'var(--foreground)', fontSize: '13px' }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Security Note */}
        <div
          className="flex items-start gap-3 p-3 rounded-2xl"
          style={{ background: 'var(--muted)' }}
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--secondary)' }}
          >
            <CheckCircle2 style={{ width: 16, height: 16, color: '#fff' }} />
          </div>
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, marginBottom: 2 }}>100% Secure Payment</p>
            <p style={{ fontSize: '11px', color: 'var(--muted-foreground)', lineHeight: 1.5 }}>
              ShopKaro Escrow protects your money. Funds are only released to the seller after you confirm delivery.
            </p>
          </div>
        </div>
      </div>

      {/* Pay Button - sticky */}
      <div
        className="sticky bottom-0 z-20 px-4 py-3"
        style={{
          background: 'rgba(245,244,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <button
          onClick={handlePay}
          disabled={!selectedMethod || isProcessing}
          className="w-full py-3.5 rounded-2xl flex items-center justify-center gap-2"
          style={{
            background: !selectedMethod || isProcessing ? 'var(--muted)' : 'var(--gradient-primary)',
            color: !selectedMethod || isProcessing ? 'var(--muted-foreground)' : '#fff',
            fontWeight: 700,
            fontSize: '14px',
            transition: 'all 0.2s',
            cursor: !selectedMethod || isProcessing ? 'not-allowed' : 'pointer',
          }}
        >
          {isProcessing ? (
            <>
              <div
                className="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin"
                style={{ borderColor: 'rgba(255,255,255,0.4)', borderTopColor: '#fff' }}
              />
              Processing...
            </>
          ) : (
            `Pay ₹${amount.toLocaleString()}`
          )}
        </button>
      </div>
    </div>
  );
}
