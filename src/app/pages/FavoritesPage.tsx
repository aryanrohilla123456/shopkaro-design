import { useState } from 'react';
import { Heart, MapPin, Star, Eye, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { mockProducts } from '../data/mockData';

export function FavoritesPage({ onNavigate }: { onNavigate: (page: string, data?: any) => void }) {
  const { t } = useLanguage();
  // In a real app, favorites would be stored in user profile or local storage
  const [favorites, setFavorites] = useState<string[]>(['1', '2', '11', '13']);
  
  const favoriteProducts = mockProducts.filter(p => favorites.includes(p.id));

  const removeFavorite = (productId: string) => {
    setFavorites(favorites.filter(id => id !== productId));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>My Favorites</h1>
          <p className="text-muted-foreground">
            {favoriteProducts.length} {favoriteProducts.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>
        {favoriteProducts.length > 0 && (
          <Button
            variant="outline"
            onClick={() => setFavorites([])}
          >
            Clear All
          </Button>
        )}
      </div>

      {favoriteProducts.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <Heart className="size-16 text-muted-foreground mb-4" />
            <h2 className="mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-6">
              Start adding products to your favorites to see them here
            </p>
            <Button onClick={() => onNavigate('products')}>
              Browse Products
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteProducts.map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer hover:shadow-lg transition-shadow overflow-hidden group relative"
            >
              <Button
                size="icon"
                variant="secondary"
                className="absolute top-2 right-2 z-10 rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFavorite(product.id);
                }}
              >
                <X className="size-4" />
              </Button>
              <div
                onClick={() => onNavigate('product-detail', { productId: product.id })}
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.condition === 'new' && (
                    <Badge className="absolute top-2 left-2 bg-green-500">
                      {t('new')}
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4 space-y-2">
                  <h3 className="line-clamp-1">{product.title}</h3>
                  <p className="text-2xl text-primary">
                    {product.price.toLocaleString()} {product.currency}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4" />
                    <span>{product.location}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex items-center gap-1">
                      <Star className="size-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{product.sellerRating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Eye className="size-4" />
                      <span>{product.views}</span>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
