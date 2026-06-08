import { useRef } from 'react';
import { CheckCircle2, Package, MapPin, Clock, Download, Share2 } from 'lucide-react';

interface OrderSuccessScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export default function OrderSuccessScreen({ onNavigate }: OrderSuccessScreenProps) {
  const order = useRef({
    id: 'SK-' + Math.random().toString(36).substr(2, 8).toUpperCase(),
    date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
    total: 5299,
  });

  const trackingSteps = [
    { label: 'Order Confirmed', sublabel: 'Just now', done: true },
    { label: 'Preparing', sublabel: 'In progress', done: false },
    { label: 'On the Way', sublabel: 'Pending', done: false },
    { label: 'Delivered', sublabel: 'Pending', done: false },
  ];

  return (
    <div className="bg-background" style={{ minHeight: '100%' }}>
      <div className="px-4 pt-20 pb-8">
        {/* Success Icon */}
        <div className="flex flex-col items-center mb-6">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mb-4"
            style={{ background: 'linear-gradient(135deg, #00C2A0, #00E5C0)', boxShadow: '0 12px 40px rgba(0,194,160,0.35)' }}
          >
            <CheckCircle2 style={{ width: 44, height: 44, color: '#fff' }} />
          </div>
          <h1 style={{ fontSize: '22px', fontWeight: 800, marginBottom: 6, textAlign: 'center' }}>
            Order Confirmed! 🎉
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--muted-foreground)', textAlign: 'center' }}>
            Thank you for shopping on ShopKaro
          </p>
        </div>

        {/* Order Details Card */}
        <div
          className="rounded-2xl p-4 mb-4"
          style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }}
        >
          <div
            className="flex items-center justify-between pb-3 mb-3"
            style={{ borderBottom: '1px solid var(--border)' }}
          >
            <div>
              <p style={{ fontSize: '11px', color: 'var(--muted-foreground)', marginBottom: 2 }}>Order ID</p>
              <p style={{ fontSize: '14px', fontWeight: 700, color: 'var(--primary)' }}>{order.current.id}</p>
            </div>
            <div className="flex gap-2">
              <button
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--muted)' }}
                onClick={() => {}}
              >
                <Share2 style={{ width: 14, height: 14 }} />
              </button>
              <button
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl"
                style={{ background: 'var(--muted)', fontSize: '12px', fontWeight: 600 }}
                onClick={() => {}}
              >
                <Download style={{ width: 12, height: 12 }} />
                Receipt
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { Icon: Clock, label: 'Estimated Delivery', value: order.current.estimatedDelivery, color: 'var(--primary)' },
              { Icon: Package, label: 'Order Status', value: 'Processing', color: 'var(--secondary)' },
              { Icon: MapPin, label: 'Delivery Address', value: 'Andheri West, Mumbai, India', color: 'var(--accent)' },
            ].map(({ Icon, label, value, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}18` }}
                >
                  <Icon style={{ width: 18, height: 18, color }} />
                </div>
                <div>
                  <p style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{label}</p>
                  <p style={{ fontSize: '13px', fontWeight: 600 }}>{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="flex items-center justify-between pt-3 mt-3"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <span style={{ fontSize: '14px', fontWeight: 700 }}>Total Paid</span>
            <span style={{ fontSize: '20px', fontWeight: 900, color: 'var(--primary)' }}>
              ₹{order.current.total.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Order Tracker */}
        <div
          className="rounded-2xl p-4 mb-6"
          style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          <h3 style={{ fontSize: '14px', fontWeight: 700, marginBottom: 14 }}>Order Progress</h3>
          {trackingSteps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: step.done ? 'var(--secondary)' : 'var(--card)',
                    border: `2px solid ${step.done ? 'var(--secondary)' : 'var(--border)'}`,
                  }}
                >
                  {step.done
                    ? <CheckCircle2 style={{ width: 14, height: 14, color: '#fff' }} />
                    : <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--muted-foreground)' }}>{i + 1}</span>
                  }
                </div>
                {i < trackingSteps.length - 1 && (
                  <div
                    style={{
                      width: '2px',
                      height: '20px',
                      background: step.done ? 'var(--secondary)' : 'var(--border)',
                    }}
                  />
                )}
              </div>
              <div className={i < trackingSteps.length - 1 ? 'pb-5' : ''}>
                <p style={{
                  fontSize: '13px',
                  fontWeight: step.done ? 700 : 400,
                  color: step.done ? 'var(--foreground)' : 'var(--muted-foreground)',
                }}>
                  {step.label}
                </p>
                <p style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{step.sublabel}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={() => onNavigate('orders')}
            className="w-full py-3.5 rounded-2xl"
            style={{ background: 'var(--gradient-primary)', color: '#fff', fontWeight: 700, fontSize: '14px' }}
          >
            Track My Order
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="w-full py-3.5 rounded-2xl"
            style={{
              background: 'var(--muted)',
              color: 'var(--foreground)',
              fontWeight: 700,
              fontSize: '14px',
              border: '1.5px solid var(--border)',
            }}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
