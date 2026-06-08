
import { Heart, Star, MapPin, ChevronLeft } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

interface FavoritesScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

const favorites = [
  {
    id: 1,
    title: 'iPhone 15 Pro Max 256GB',
    price: 85000,
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1080',
    rating: 4.8,
    reviews: 234,
    location: 'Kabul',
  },
  {
    id: 2,
    title: 'Toyota Corolla 2024',
    price: 2850000,
    image: 'https://images.unsplash.com/photo-1618642624018-a370cbf3cd80?w=1080',
    rating: 4.9,
    reviews: 156,
    location: 'Herat',
  },
];

export default function FavoritesScreen({ onNavigate }: FavoritesScreenProps) {
  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold">Favorites</h1>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center mb-6">
            <Heart className="w-16 h-16 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">No favorites yet</h2>
          <p className="text-muted-foreground text-center mb-8">
            Start adding items you love
          </p>
          <Button onClick={() => onNavigate('home')} size="lg" className="rounded-full">
            Explore Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b px-4 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">Favorites</h1>
            <p className="text-sm text-muted-foreground">{favorites.length} items</p>
          </div>
        </div>
      </div>

      {/* Favorites Grid */}
      <div className="px-4 py-6">
        <div className="grid grid-cols-2 gap-4">
          {favorites.map((product, index) => (
            <div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <Card className="overflow-hidden border-0 shadow-sm hover:shadow-md transition-shadow">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-40 object-cover"
                  />
                  <button className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center">
                    <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                  </button>
                </div>
                <CardContent className="p-3">
                  <h3 className="font-semibold text-sm mb-1 line-clamp-2">{product.title}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-medium">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {product.location}
                  </p>
                  <p className="text-lg font-bold text-primary">
                    ${product.price.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
