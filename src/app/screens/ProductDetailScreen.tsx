import { useState } from 'react';
import {
  Heart, Share2, MapPin, Star, ShieldCheck, MessageCircle,
  Phone, ChevronLeft, ChevronRight, ShoppingCart, Zap,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner';
import { products } from '../data/appData';

interface ProductDetailScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  productId?: string | number;
}

const reviewsData = [
  { id: 1, user: 'Rahul Sharma', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=RS', rating: 5, comment: 'Excellent product! Exactly as described. Fast delivery.', date: '2 days ago' },
  { id: 2, user: 'Priya Patel', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=PP', rating: 5, comment: 'Great quality and fair price. Highly recommend!', date: '1 week ago' },
  { id: 3, user: 'Amit Kumar', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=AK', rating: 4, comment: 'Good product, but delivery took a bit longer.', date: '2 weeks ago' },
];

export default function ProductDetailScreen({ onNavigate, productId }: ProductDetailScreenProps) {
  const product = products.find(p => p.id === Number(productId)) || products[0];
  const [currentImg, setCurrentImg] = useState(0);
  const [isFav, setIsFav] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const { addToCart } = useCart();

  const images = product.images?.length ? product.images : [product.image];
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  const specs = [
    { label: 'Condition', value: product.condition },
    { label: 'Category', value: product.category.charAt(0).toUpperCase() + product.category.slice(1) },
    { label: 'Location', value: product.location },
    { label: 'Stock', value: `${product.stock} available` },
    { label: 'Seller Rating', value: `${product.seller.rating} ⭐` },
    { label: 'Total Sales', value: `${product.seller.sales.toLocaleString()} sold` },
  ];

  const handleAddToCart = () => {
    addToCart({
      id: String(product.id),
      productId: String(product.id),
      title: product.title,
      price: product.price,
      image: product.image,
      seller: product.seller.name,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    onNavigate('cart');
  };

  return (
    <div className="bg-background" style={{ minHeight: '100%' }}>
      {/* Sticky Header */}
      <div
        className="sticky top-0 z-30 flex items-center justify-between px-4 pb-3"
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
        <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--foreground)' }}>Product Details</span>
        <div className="flex gap-2">
          <button
            onClick={() => toast.info('Share link copied!')}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'var(--muted)' }}
          >
            <Share2 style={{ width: 16, height: 16 }} />
          </button>
          <button
            onClick={() => setIsFav(f => !f)}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'var(--muted)' }}
          >
            <Heart style={{ width: 16, height: 16, color: isFav ? '#FF5A5F' : 'var(--foreground)', fill: isFav ? '#FF5A5F' : 'transparent' }} />
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="relative" style={{ height: '260px', background: 'var(--muted)' }}>
        <img
          src={images[currentImg]}
          alt={product.title}
          className="w-full h-full object-cover"
        />
        {images.length > 1 && (
          <>
            <button
              onClick={() => setCurrentImg(i => (i - 1 + images.length) % images.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.9)' }}
            >
              <ChevronLeft style={{ width: 18, height: 18 }} />
            </button>
            <button
              onClick={() => setCurrentImg(i => (i + 1) % images.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.9)' }}
            >
              <ChevronRight style={{ width: 18, height: 18 }} />
            </button>
          </>
        )}
        {discount > 0 && (
          <div
            className="absolute top-3 left-3 px-2.5 py-1 rounded-lg"
            style={{ background: 'var(--accent)', color: '#fff', fontSize: '12px', fontWeight: 700 }}
          >
            -{discount}%
          </div>
        )}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImg(i)}
              style={{
                width: i === currentImg ? '20px' : '6px',
                height: '6px',
                borderRadius: '3px',
                background: i === currentImg ? '#fff' : 'rgba(255,255,255,0.5)',
                transition: 'all 0.2s',
              }}
            />
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h1 className="flex-1" style={{ fontSize: '17px', fontWeight: 700, lineHeight: 1.35, color: 'var(--foreground)' }}>
            {product.title}
          </h1>
          {product.badge && (
            <span
              className="px-2 py-0.5 rounded-lg text-xs font-bold shrink-0"
              style={{ background: 'var(--secondary)', color: '#fff' }}
            >
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-3">
          <div className="flex items-center gap-1">
            <Star style={{ width: 13, height: 13, color: '#FFB300', fill: '#FFB300' }} />
            <span style={{ fontSize: '13px', fontWeight: 700 }}>{product.rating}</span>
            <span style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>({product.reviews})</span>
          </div>
          <div className="flex items-center gap-1" style={{ color: 'var(--muted-foreground)' }}>
            <MapPin style={{ width: 12, height: 12 }} />
            <span style={{ fontSize: '12px' }}>{product.location}</span>
          </div>
          <span
            className="px-2 py-0.5 rounded-full text-xs"
            style={{ background: 'var(--muted)', color: 'var(--muted-foreground)' }}
          >
            {product.condition}
          </span>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)' }}>
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span style={{ fontSize: '14px', color: 'var(--muted-foreground)', textDecoration: 'line-through' }}>
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* Seller Card */}
      <div
        className="mx-4 mb-4 p-3 rounded-2xl flex items-center gap-3"
        style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}
      >
        <img
          src={product.seller.avatar}
          alt={product.seller.name}
          className="w-10 h-10 rounded-full object-cover"
          style={{ background: 'var(--border)' }}
        />
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <span style={{ fontSize: '13px', fontWeight: 700 }}>{product.seller.name}</span>
            {product.seller.verified && (
              <ShieldCheck style={{ width: 13, height: 13, color: 'var(--secondary)' }} />
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <Star style={{ width: 11, height: 11, color: '#FFB300', fill: '#FFB300' }} />
            <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>
              {product.seller.rating} · {product.seller.sales.toLocaleString()} sales
            </span>
          </div>
        </div>
        <button
          onClick={() => toast.info('Calling seller...')}
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'var(--primary)' }}
        >
          <Phone style={{ width: 15, height: 15, color: '#fff' }} />
        </button>
      </div>

      {/* Tabs */}
      <div className="px-4 mb-3">
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--muted)' }}>
          {(['description', 'specs', 'reviews'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors"
              style={{
                background: activeTab === tab ? 'var(--card)' : 'transparent',
                color: activeTab === tab ? 'var(--primary)' : 'var(--muted-foreground)',
                boxShadow: activeTab === tab ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 pb-4">
        {activeTab === 'description' && (
          <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--muted-foreground)' }}>
            {product.description}
          </p>
        )}
        {activeTab === 'specs' && (
          <div>
            {specs.map(spec => (
              <div
                key={spec.label}
                className="flex justify-between py-2.5"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <span style={{ fontSize: '13px', color: 'var(--muted-foreground)' }}>{spec.label}</span>
                <span style={{ fontSize: '13px', fontWeight: 600 }}>{spec.value}</span>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'reviews' && (
          <div className="space-y-3">
            {reviewsData.map(review => (
              <div
                key={review.id}
                className="p-3 rounded-2xl"
                style={{ background: 'var(--muted)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <img src={review.avatar} alt={review.user} className="w-8 h-8 rounded-full" />
                  <div className="flex-1">
                    <span style={{ fontSize: '12px', fontWeight: 700 }}>{review.user}</span>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          style={{
                            width: 10, height: 10,
                            color: i < review.rating ? '#FFB300' : 'var(--border)',
                            fill: i < review.rating ? '#FFB300' : 'var(--border)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--muted-foreground)' }}>{review.date}</span>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--muted-foreground)' }}>{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Action Bar - sticky inside scroll container */}
      <div
        className="sticky bottom-0 z-20 px-4 py-3"
        style={{
          background: 'rgba(245,244,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="flex gap-2">
          <button
            onClick={() => onNavigate('chat', { chatId: 1 })}
            className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-2xl"
            style={{
              background: 'var(--muted)',
              border: '1.5px solid var(--border)',
              color: 'var(--foreground)',
              flexShrink: 0,
            }}
          >
            <MessageCircle style={{ width: 16, height: 16 }} />
            <span style={{ fontSize: '12px', fontWeight: 600 }}>Chat</span>
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl"
            style={{
              background: 'transparent',
              border: '1.5px solid var(--primary)',
              color: 'var(--primary)',
            }}
          >
            <ShoppingCart style={{ width: 15, height: 15 }} />
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Add to Cart</span>
          </button>
          <button
            onClick={handleBuyNow}
            className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl"
            style={{ background: 'var(--gradient-primary)', color: '#fff' }}
          >
            <Zap style={{ width: 15, height: 15 }} />
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Buy Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
