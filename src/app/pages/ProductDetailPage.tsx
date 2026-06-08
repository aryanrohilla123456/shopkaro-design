import { useState } from 'react';
import { MapPin, Star, Eye, Heart, Share2, Flag, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Separator } from '../components/ui/separator';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { mockProducts, mockReviews } from '../data/mockData';

export function ProductDetailPage({
  onNavigate,
  productId
}: {
  onNavigate: (page: string, data?: any) => void;
  productId: string;
}) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const product = mockProducts.find(p => p.id === productId);
  const sellerReviews = mockReviews.filter(r => r.targetId === product?.sellerId);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="text-center py-12">
        <p>Product not found</p>
        <Button onClick={() => onNavigate('home')} className="mt-4">
          Go to Home
        </Button>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <div className="space-y-6">
      <Button variant="outline" onClick={() => onNavigate('products')}>
        <ChevronLeft className="size-4 mr-2" />
        Back to Products
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-secondary">
            <img
              src={product.images[currentImageIndex]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            {product.images.length > 1 && (
              <>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full"
                  onClick={prevImage}
                >
                  <ChevronLeft className="size-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full"
                  onClick={nextImage}
                >
                  <ChevronRight className="size-4" />
                </Button>
              </>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    idx === currentImageIndex ? 'border-primary' : 'border-transparent'
                  }`}
                  onClick={() => setCurrentImageIndex(idx)}
                >
                  <img src={img} alt={`${product.title} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between mb-2">
              <h1>{product.title}</h1>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Heart className="size-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="size-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Eye className="size-4" />
                <span>{product.views} views</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="size-4" />
                <span>{product.location}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <p className="text-4xl text-primary">
                {product.price.toLocaleString()} {product.currency}
              </p>
              <Badge variant={product.condition === 'new' ? 'default' : 'secondary'}>
                {product.condition === 'new' ? t('new') : t('used')}
              </Badge>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="mb-2">Description</h3>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          <Separator />

          {/* Seller Info */}
          <Card>
            <CardContent className="p-4">
              <h3 className="mb-4">Seller Information</h3>
              <div className="flex items-start gap-4">
                <Avatar className="size-16">
                  <AvatarImage src={product.sellerAvatar} />
                  <AvatarFallback>{product.sellerName[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium">{product.sellerName}</p>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="size-4 fill-yellow-400 text-yellow-400" />
                    <span>{product.sellerRating}</span>
                    <span className="text-muted-foreground">({sellerReviews.length} reviews)</span>
                  </div>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-sm"
                    onClick={() => onNavigate('profile', { userId: product.sellerId })}
                  >
                    View Profile
                  </Button>
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => onNavigate('payment', { productId: product.id, amount: product.price })}
                >
                  Buy Now
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={() => onNavigate('messages', { productId: product.id })}>
                    {t('contactSeller')}
                  </Button>
                  <Button variant="outline">
                    Call Seller
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button variant="outline" className="w-full">
            <Flag className="size-4 mr-2" />
            Report this listing
          </Button>
        </div>
      </div>

      {/* Reviews Section */}
      {sellerReviews.length > 0 && (
        <div className="space-y-4">
          <h2>Seller Reviews ({sellerReviews.length})</h2>
          <div className="space-y-4">
            {sellerReviews.slice(0, 3).map((review) => (
              <Card key={review.id}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={review.userAvatar} />
                      <AvatarFallback>{review.userName[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium">{review.userName}</p>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`size-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-muted-foreground'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {review.timestamp.toLocaleDateString()}
                      </p>
                      <p>{review.comment}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Similar Products */}
      <div className="space-y-4">
        <h2>Similar Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockProducts
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <Card
                key={p.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('product-detail', { productId: p.id })}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                </div>
                <CardContent className="p-3 space-y-1">
                  <h4 className="line-clamp-1 text-sm">{p.title}</h4>
                  <p className="text-primary">
                    {p.price.toLocaleString()} {p.currency}
                  </p>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </div>
  );
}
