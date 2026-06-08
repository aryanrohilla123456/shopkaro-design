import { useState } from 'react';
import { Search, MapPin, Star, Eye, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../contexts/LanguageContext';
import { mockProducts, categories } from '../data/mockData';
import * as Icons from 'lucide-react';

export function HomePage({ onNavigate }: { onNavigate: (page: string, data?: any) => void }) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const featuredProducts = mockProducts.filter(p => p.isFeatured);

  return (
    <div className="space-y-8 pb-8">
      {/* Hero Section with Search */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-8 rounded-lg">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h1 className="text-4xl">
            {t('appName')}
          </h1>
          <p className="text-lg opacity-90">
            Afghanistan's Premier Marketplace
          </p>
          <div className="flex gap-2 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 opacity-50" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('search')}
                className="pl-10 bg-background text-foreground"
              />
            </div>
            <Button onClick={() => onNavigate('products', { search: searchQuery })}>
              {t('search')}
            </Button>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div>
        <h2 className="mb-4">{t('categories')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => {
            const IconComponent = (Icons as any)[category.icon] || Icons.Package;
            return (
              <Card
                key={category.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('products', { category: category.id })}
              >
                <CardContent className="p-4 flex flex-col items-center justify-center gap-2 text-center">
                  <IconComponent className="size-8" />
                  <span className="text-sm">{category.name}</span>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2>{t('featuredProducts')}</h2>
          <Button variant="outline" onClick={() => onNavigate('products')}>
            {t('viewAll')}
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer hover:shadow-lg transition-shadow overflow-hidden group"
              onClick={() => onNavigate('product-detail', { productId: product.id })}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-2 right-2 rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <Heart className="size-4" />
                </Button>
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
            </Card>
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2>{t('newArrivals')}</h2>
          <Button variant="outline" onClick={() => onNavigate('products')}>
            {t('viewAll')}
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockProducts.slice(3, 7).map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onNavigate('product-detail', { productId: product.id })}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-3 space-y-1">
                <h4 className="line-clamp-1 text-sm">{product.title}</h4>
                <p className="text-primary">
                  {product.price.toLocaleString()} {product.currency}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Trust & Safety Banner */}
      <Card className="bg-secondary">
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="mx-auto size-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                <Icons.Shield className="size-6" />
              </div>
              <h3>Secure Payments</h3>
              <p className="text-sm text-muted-foreground">
                Protected transactions with escrow support
              </p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto size-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                <Icons.Users className="size-6" />
              </div>
              <h3>Verified Sellers</h3>
              <p className="text-sm text-muted-foreground">
                Trusted community with ratings & reviews
              </p>
            </div>
            <div className="space-y-2">
              <div className="mx-auto size-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                <Icons.MessageSquare className="size-6" />
              </div>
              <h3>In-App Messaging</h3>
              <p className="text-sm text-muted-foreground">
                Safe communication without sharing contacts
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
