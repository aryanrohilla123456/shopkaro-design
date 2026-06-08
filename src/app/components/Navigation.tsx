import { Home, Package, MessageSquare, User, PlusCircle, Search, ShieldCheck, Globe, Heart, Bell, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const { user, logout } = useAuth();
  const { t, language, setLanguage } = useLanguage();

  const menuItems = [
    { id: 'home', label: t('home'), icon: Home },
    { id: 'products', label: t('categories'), icon: Search },
    { id: 'messages', label: t('messages'), icon: MessageSquare, requiresAuth: true },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate('home')}
              className="text-2xl font-bold text-primary hover:opacity-80 transition-opacity"
            >
              {t('appName')}
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              {menuItems.map((item) => {
                if (item.requiresAuth && !user) return null;
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={currentPage === item.id ? 'default' : 'ghost'}
                    onClick={() => onNavigate(item.id)}
                    className="gap-2"
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <Select value={language} onValueChange={(val) => setLanguage(val as any)}>
              <SelectTrigger className="w-[100px]">
                <Globe className="size-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="fa">دری</SelectItem>
                <SelectItem value="ps">پښتو</SelectItem>
              </SelectContent>
            </Select>

            {user ? (
              <>
                {/* Sell Button */}
                <Button onClick={() => onNavigate('create-product')} className="gap-2">
                  <PlusCircle className="size-4" />
                  <span className="hidden sm:inline">{t('sellNow')}</span>
                </Button>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          {user.email || user.phone}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onNavigate('profile')}>
                      <User className="mr-2 size-4" />
                      {t('profile')}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onNavigate('profile')}>
                      <Package className="mr-2 size-4" />
                      My Listings
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onNavigate('orders')}>
                      <ShoppingBag className="mr-2 size-4" />
                      Order History
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onNavigate('favorites')}>
                      <Heart className="mr-2 size-4" />
                      Favorites
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onNavigate('messages')}>
                      <MessageSquare className="mr-2 size-4" />
                      {t('messages')}
                      <Badge variant="secondary" className="ml-auto">2</Badge>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onNavigate('notifications')}>
                      <Bell className="mr-2 size-4" />
                      Notifications
                      <Badge variant="secondary" className="ml-auto">3</Badge>
                    </DropdownMenuItem>
                    {user.isAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => onNavigate('admin')}>
                          <ShieldCheck className="mr-2 size-4" />
                          {t('admin')}
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      {t('logout')}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => onNavigate('login')}>
                  {t('login')}
                </Button>
                <Button onClick={() => onNavigate('register')}>
                  {t('register')}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-50">
        <div className="grid grid-cols-4 h-16">
          {menuItems.slice(0, 3).map((item) => {
            if (item.requiresAuth && !user) return null;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center gap-1 ${
                  currentPage === item.id ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <Icon className="size-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={() => onNavigate(user ? 'profile' : 'login')}
            className={`flex flex-col items-center justify-center gap-1 ${
              currentPage === 'profile' ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            <User className="size-5" />
            <span className="text-xs">{t('profile')}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}