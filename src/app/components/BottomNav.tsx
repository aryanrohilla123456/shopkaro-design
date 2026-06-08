import { Home, Search, Plus, MessageCircle, User } from 'lucide-react';

interface BottomNavProps {
  currentScreen: string;
  onNavigate: (screen: any) => void;
}

const items = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'explore', icon: Search, label: 'Explore' },
  { id: '__post__', icon: Plus, label: 'Sell', isFab: true },
  { id: 'messages', icon: MessageCircle, label: 'Messages' },
  { id: 'profile', icon: User, label: 'Profile' },
];

export default function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  return (
    <div className="sticky bottom-0 left-0 right-0 z-50">
      <div className="flex items-center justify-around h-16 px-2 mx-3 mb-4 rounded-[26px]"
        style={{
          background: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 -2px 20px rgba(91,76,219,0.08), 0 8px 32px rgba(91,76,219,0.15)',
          border: '1px solid rgba(200,198,255,0.5)',
        }}>
        {items.map(item => {
          const Icon = item.icon;
          const active = currentScreen === item.id;
          if (item.isFab) {
            return (
              <button
                key={item.id}
                onClick={() => onNavigate('auth')}
                className="relative -top-3 flex items-center justify-center"
                style={{ width: 50, height: 50, borderRadius: 17, background: 'linear-gradient(135deg,#5B4CDB,#7C6EF5)', boxShadow: '0 8px 24px rgba(91,76,219,0.45)', flexShrink: 0 }}
              >
                <Plus style={{ width: 24, height: 24, color: '#fff', strokeWidth: 2.5 }} />
              </button>
            );
          }
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-0.5 h-full justify-center"
              style={{ minWidth: 48 }}
            >
              <div className="relative flex items-center justify-center p-1.5">
                {active && (
                  <div className="absolute inset-0 rounded-xl" style={{ background: 'rgba(91,76,219,0.1)' }} />
                )}
                <Icon style={{ width: 22, height: 22, color: active ? '#5B4CDB' : '#9490B4', strokeWidth: active ? 2.5 : 1.8 }} />
              </div>
              <span style={{ fontSize: '10px', fontWeight: active ? 700 : 500, color: active ? '#5B4CDB' : '#9490B4' }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
