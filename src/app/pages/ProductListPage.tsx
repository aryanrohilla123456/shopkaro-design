import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, MapPin, Star, Eye, Heart, Grid3x3, List } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';
import { Slider } from '../components/ui/slider';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { useLanguage } from '../contexts/LanguageContext';
import { mockProducts, categories } from '../data/mockData';

export function ProductListPage({
  onNavigate,
  filters
}: {
  onNavigate: (page: string, data?: any) => void;
  filters?: { search?: string; category?: string };
}) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState(filters?.search || '');
  const [selectedCategory, setSelectedCategory] = useState(filters?.category || 'all');
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  const [condition, setCondition] = useState<string>('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProducts = useMemo(() => {
    let products = [...mockProducts];

    // Search filter
    if (searchQuery) {
      products = products.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      products = products.filter(p => p.category === selectedCategory);
    }

    // Price filter
    products = products.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Condition filter
    if (condition !== 'all') {
      products = products.filter(p => p.condition === condition);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        products.sort((a, b) => b.views - a.views);
        break;
      case 'newest':
      default:
        products.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    }

    return products;
  }, [searchQuery, selectedCategory, priceRange, condition, sortBy]);

  return (
    <div className="space-y-6">
      {/* Search and Filters Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('search')}
            className="pl-10"
          />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <SlidersHorizontal className="size-4 mr-2" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>
                Refine your search results
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-6 mt-6">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Price Range</Label>
                <div className="pt-2">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={5000000}
                    step={10000}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{priceRange[0].toLocaleString()} AFN</span>
                    <span>{priceRange[1].toLocaleString()} AFN</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Condition</Label>
                <RadioGroup value={condition} onValueChange={setCondition}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="all" id="all" />
                    <Label htmlFor="all">All</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="new" id="new" />
                    <Label htmlFor="new">{t('new')}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="used" id="used" />
                    <Label htmlFor="used">{t('used')}</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          {filteredProducts.length} products found
        </p>
        <div className="flex items-center gap-2">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            {viewMode === 'grid' ? <List className="size-4" /> : <Grid3x3 className="size-4" />}
          </Button>
        </div>
      </div>

      {/* Products Grid/List */}
      <div className={viewMode === 'grid'
        ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
        : 'space-y-4'
      }>
        {filteredProducts.map((product) => (
          <Card
            key={product.id}
            className={`cursor-pointer hover:shadow-lg transition-shadow overflow-hidden group ${
              viewMode === 'list' ? 'flex flex-row' : ''
            }`}
            onClick={() => onNavigate('product-detail', { productId: product.id })}
          >
            <div className={`relative overflow-hidden ${
              viewMode === 'list' ? 'w-48' : 'aspect-square'
            }`}>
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
            <CardContent className={`p-4 space-y-2 ${viewMode === 'list' ? 'flex-1' : ''}`}>
              <h3 className="line-clamp-1">{product.title}</h3>
              {viewMode === 'list' && (
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
              )}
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

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found matching your criteria.</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setPriceRange([0, 5000000]);
              setCondition('all');
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}
