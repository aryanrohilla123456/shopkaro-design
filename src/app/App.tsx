import { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';

import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ThemeProvider } from './contexts/ThemeProvider';

import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import ServicesScreen from './screens/ServicesScreen';
import ProfileScreen from './screens/ProfileScreen';
import MessagesScreen from './screens/MessagesScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import PaymentScreen from './screens/PaymentScreen';
import OrderSuccessScreen from './screens/OrderSuccessScreen';
import SearchScreen from './screens/SearchScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import SettingsScreen from './screens/SettingsScreen';
import MyOrdersScreen from './screens/MyOrdersScreen';
import AuthScreen from './screens/AuthScreen';
import ChatScreen from './screens/ChatScreen';
import BottomNav from './components/BottomNav';

export type Screen =
  | 'splash' | 'onboarding' | 'home' | 'explore' | 'services'
  | 'messages' | 'profile' | 'product-detail' | 'cart' | 'checkout'
  | 'payment' | 'order-success' | 'search' | 'favorites' | 'notifications'
  | 'settings' | 'orders' | 'chat' | 'auth';

const BOTTOM_NAV_SCREENS: Screen[] = ['home', 'explore', 'services', 'messages', 'profile'];
const NO_BOTTOM_NAV: Screen[] = ['splash', 'onboarding', 'cart', 'checkout', 'payment', 'order-success', 'search', 'product-detail', 'chat', 'auth'];

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: 'linear-gradient(160deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
    >
      {/* Desktop: iPhone frame */}
      <div className="hidden md:block relative">
        {/* Phone shell */}
        <div
          className="relative"
          style={{
            width: '393px',
            height: '852px',
            background: '#1A1A1A',
            borderRadius: '55px',
            padding: '12px',
            boxShadow: '0 0 0 2px #3A3A3A, 0 40px 120px rgba(0,0,0,0.8), inset 0 0 0 1px #555',
          }}
        >
          {/* Side buttons */}
          <div className="absolute left-[-3px] top-[120px] w-[3px] h-[32px] rounded-l bg-[#3A3A3A]" />
          <div className="absolute left-[-3px] top-[165px] w-[3px] h-[64px] rounded-l bg-[#3A3A3A]" />
          <div className="absolute left-[-3px] top-[240px] w-[3px] h-[64px] rounded-l bg-[#3A3A3A]" />
          <div className="absolute right-[-3px] top-[175px] w-[3px] h-[96px] rounded-r bg-[#3A3A3A]" />

          {/* Screen area */}
          <div
            className="relative overflow-hidden bg-background"
            style={{ borderRadius: '44px', height: '100%', width: '100%' }}
          >
            {/* Dynamic Island */}
            <div
              className="absolute top-3 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center"
              style={{ width: '126px', height: '37px', background: '#1A1A1A', borderRadius: '20px' }}
            />
            {/* Status bar */}
            <div className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-8 pt-[14px] pb-2" style={{ background: 'transparent' }}>
              <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--foreground)' }}>9:41</span>
              <div className="w-[126px]" />
              <div className="flex items-center gap-1.5">
                <div className="flex gap-0.5 items-end h-3">
                  {[3,4,5,6].map(h => <div key={h} className="w-1 rounded-sm bg-foreground" style={{ height: `${h}px` }} />)}
                </div>
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                  <path d="M8 2.4C5.6 2.4 3.5 3.4 2 5L0.5 3.4C2.4 1.3 5.1 0 8 0s5.6 1.3 7.5 3.4L14 5c-1.5-1.6-3.6-2.6-6-2.6z" fill="currentColor"/>
                  <path d="M8 5.6C6.4 5.6 5 6.2 4 7.2L2.5 5.6C3.9 4.2 5.8 3.2 8 3.2s4.1 1 5.5 2.4L12 7.2c-1-1-2.4-1.6-4-1.6z" fill="currentColor"/>
                  <circle cx="8" cy="10" r="1.5" fill="currentColor"/>
                </svg>
                <div className="flex items-center gap-0.5">
                  <div className="rounded-sm bg-foreground" style={{ width: '22px', height: '11px', border: '1px solid currentColor', padding: '1px' }}>
                    <div className="h-full rounded-xs bg-foreground" style={{ width: '70%' }} />
                  </div>
                </div>
              </div>
            </div>
            {/* App content */}
            <div className="absolute inset-0 overflow-y-auto overflow-x-hidden flex flex-col">
              {children}
            </div>
            {/* Home indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 rounded-full z-50" style={{ background: 'rgba(0,0,0,0.3)' }} />
          </div>
        </div>
        {/* Label */}
        <p className="text-center mt-6 text-white/40 text-sm">ShopKaro · India's Premier Marketplace</p>
      </div>

      {/* Mobile: full screen */}
      <div className="md:hidden w-full min-h-screen bg-background">
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [screenData, setScreenData] = useState<any>(null);
  const [history, setHistory] = useState<Screen[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const seen = localStorage.getItem('hasSeenOnboarding');
      setCurrentScreen(seen ? 'home' : 'onboarding');
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (screen: Screen, data?: any) => {
    setHistory(h => [...h, currentScreen]);
    setScreenData(data);
    setCurrentScreen(screen);
    // Scroll to top
    const el = document.querySelector('.app-scroll');
    if (el) el.scrollTop = 0;
  };

  const handleBack = () => {
    const prev = history[history.length - 1];
    if (prev) {
      setHistory(h => h.slice(0, -1));
      setCurrentScreen(prev);
    } else {
      setCurrentScreen('home');
    }
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    setCurrentScreen('home');
  };

  const showBottomNav = BOTTOM_NAV_SCREENS.includes(currentScreen);

  const renderScreen = () => {
    const nav = handleNavigate;
    const back = handleBack;
    switch (currentScreen) {
      case 'splash': return <SplashScreen />;
      case 'onboarding': return <OnboardingScreen onComplete={handleOnboardingComplete} />;
      case 'home': return <HomeScreen onNavigate={nav} />;
      case 'explore': return <ExploreScreen onNavigate={nav} />;
      case 'services': return <ServicesScreen onNavigate={nav} />;
      case 'messages': return <MessagesScreen onNavigate={nav} />;
      case 'profile': return <ProfileScreen onNavigate={nav} />;
      case 'product-detail': return <ProductDetailScreen onNavigate={nav} productId={screenData?.productId} />;
      case 'cart': return <CartScreen onNavigate={nav} />;
      case 'checkout': return <CheckoutScreen onNavigate={nav} />;
      case 'payment': return <PaymentScreen onNavigate={nav} amount={screenData?.amount} />;
      case 'order-success': return <OrderSuccessScreen onNavigate={nav} />;
      case 'search': return <SearchScreen onNavigate={nav} />;
      case 'favorites': return <FavoritesScreen onNavigate={nav} />;
      case 'notifications': return <NotificationsScreen onNavigate={nav} />;
      case 'settings': return <SettingsScreen onNavigate={nav} />;
      case 'orders': return <MyOrdersScreen onNavigate={nav} />;
      case 'chat': return <ChatScreen onNavigate={nav} onBack={back} chatId={screenData?.chatId} />;
      case 'auth': return <AuthScreen onNavigate={nav} onBack={back} />;
      default: return <HomeScreen onNavigate={nav} />;
    }
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <PhoneFrame>
            <div className="app-scroll relative flex-1 flex flex-col">
              <div className="flex-1">
                {renderScreen()}
              </div>
              {showBottomNav && (
                <BottomNav currentScreen={currentScreen} onNavigate={handleNavigate} />
              )}
            </div>
          </PhoneFrame>
          <Toaster position="top-center" richColors />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
