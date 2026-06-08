import { ChevronLeft, Trash2, Plus, Minus, ShoppingBag, Tag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface CartScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

const DELIVERY_FEE = 40;
const SERVICE_FEE = 10;

export default function CartScreen({ onNavigate }: CartScreenProps) {
  const { cart, removeFromCart, updateQuantity, getCartTotal, getCartCount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col bg-background" style={{ minHeight: '100%' }}>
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
            onClick={() => onNavigate('home')}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'var(--muted)' }}
          >
            <ChevronLeft style={{ width: 20, height: 20 }} />
          </button>
          <h1 style={{ fontSize: '17px', fontWeight: 700 }}>Shopping Cart</h1>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
            style={{ background: 'var(--muted)' }}
          >
            <ShoppingBag style={{ width: 36, height: 36, color: 'var(--muted-foreground)' }} />
          </div>
          <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: 8 }}>Your cart is empty</h2>
          <p style={{ fontSize: '13px', color: 'var(--muted-foreground)', textAlign: 'center', marginBottom: 24 }}>
            Browse products and services and add them to your cart
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="px-8 py-3 rounded-2xl"
            style={{ background: 'var(--gradient-primary)', color: '#fff', fontWeight: 700, fontSize: '14px' }}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const total = subtotal + DELIVERY_FEE + SERVICE_FEE;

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
          onClick={() => onNavigate('home')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'var(--muted)' }}
        >
          <ChevronLeft style={{ width: 20, height: 20 }} />
        </button>
        <div className="flex-1">
          <h1 style={{ fontSize: '17px', fontWeight: 700 }}>Shopping Cart</h1>
          <p style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{getCartCount()} items</p>
        </div>
      </div>

      {/* Cart Items */}
      <div className="px-4 pt-4 pb-2 space-y-3">
        {cart.map(item => (
          <div
            key={item.id}
            className="flex gap-3 p-3 rounded-2xl"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-xs)',
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-18 h-18 object-cover rounded-xl flex-shrink-0"
              style={{ width: '72px', height: '72px' }}
            />
            <div className="flex-1 min-w-0">
              <h3
                style={{ fontSize: '13px', fontWeight: 700, marginBottom: 2, lineHeight: 1.3, color: 'var(--foreground)' }}
                className="line-clamp-2"
              >
                {item.title}
              </h3>
              <p style={{ fontSize: '11px', color: 'var(--muted-foreground)', marginBottom: 4 }}>{item.seller}</p>
              <p style={{ fontSize: '15px', fontWeight: 800, color: 'var(--primary)' }}>
                ₹{item.price.toLocaleString()}
              </p>
            </div>
            <div className="flex flex-col items-end justify-between flex-shrink-0">
              <button
                onClick={() => removeFromCart(item.id)}
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: '#FFF0F0' }}
              >
                <Trash2 style={{ width: 13, height: 13, color: 'var(--destructive)' }} />
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--muted)', opacity: item.quantity <= 1 ? 0.4 : 1 }}
                >
                  <Minus style={{ width: 12, height: 12 }} />
                </button>
                <span style={{ fontSize: '13px', fontWeight: 700, minWidth: '18px', textAlign: 'center' }}>
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--primary)', color: '#fff' }}
                >
                  <Plus style={{ width: 12, height: 12 }} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Promo Code */}
      <div className="mx-4 mb-4">
        <div
          className="flex items-center gap-2 px-3 py-2.5 rounded-2xl"
          style={{ background: 'var(--muted)', border: '1.5px dashed var(--border)' }}
        >
          <Tag style={{ width: 15, height: 15, color: 'var(--secondary)' }} />
          <input
            placeholder="Enter promo code"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: 'var(--foreground)' }}
          />
          <button
            className="px-3 py-1 rounded-xl text-xs font-bold"
            style={{ background: 'var(--secondary)', color: '#fff' }}
          >
            Apply
          </button>
        </div>
      </div>

      {/* Order Summary */}
      <div
        className="mx-4 mb-4 rounded-2xl p-4"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
      >
        <h3 style={{ fontSize: '14px', fontWeight: 700, marginBottom: 12 }}>Order Summary</h3>
        <div className="space-y-2.5">
          <div className="flex justify-between">
            <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>
              Subtotal ({getCartCount()} items)
            </span>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>₹{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>Delivery Fee</span>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>₹{DELIVERY_FEE.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>Service Fee</span>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>₹{SERVICE_FEE.toLocaleString()}</span>
          </div>
          <div
            className="flex justify-between pt-2.5"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <span style={{ fontSize: '14px', fontWeight: 700 }}>Total</span>
            <span style={{ fontSize: '17px', fontWeight: 800, color: 'var(--primary)' }}>
              ₹{total.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Checkout Button - sticky inside scroll container */}
      <div
        className="sticky bottom-0 z-20 px-4 py-3"
        style={{
          background: 'rgba(245,244,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <button
          className="w-full py-3.5 rounded-2xl"
          style={{ background: 'var(--gradient-primary)', color: '#fff', fontWeight: 700, fontSize: '14px' }}
          onClick={() => onNavigate('checkout')}
        >
          Proceed to Checkout · ₹{total.toLocaleString()}
        </button>
      </div>
    </div>
  );
}
