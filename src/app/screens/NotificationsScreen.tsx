
import { ChevronLeft, Package, Heart, MessageCircle, Tag, Settings } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';

interface NotificationsScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

const notifications = [
  {
    id: 1,
    type: 'order',
    icon: Package,
    title: 'Order Shipped',
    message: 'Your order #ORD-AB123 has been shipped and will arrive in 2-3 days',
    time: '5 min ago',
    read: false,
    color: '#6C5CE7',
  },
  {
    id: 2,
    type: 'message',
    icon: MessageCircle,
    title: 'New Message',
    message: 'Ahmad Rezai: "Is the iPhone still available?"',
    time: '1 hour ago',
    read: false,
    color: '#00D4AA',
  },
  {
    id: 3,
    type: 'favorite',
    icon: Heart,
    title: 'Price Drop',
    message: 'Samsung Galaxy S24 you favorited is now $70,000',
    time: '3 hours ago',
    read: false,
    color: '#FF6B6B',
  },
  {
    id: 4,
    type: 'offer',
    icon: Tag,
    title: 'Special Offer',
    message: 'Get 15% off on all electronics this weekend!',
    time: '1 day ago',
    read: true,
    color: '#FFA502',
  },
  {
    id: 5,
    type: 'order',
    icon: Package,
    title: 'Order Delivered',
    message: 'Your order #ORD-XY789 has been delivered successfully',
    time: '2 days ago',
    read: true,
    color: '#6C5CE7',
  },
];

export default function NotificationsScreen({ onNavigate }: NotificationsScreenProps) {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground">{unreadCount} unread</p>
              )}
            </div>
          </div>
          <button className="p-2 rounded-full hover:bg-accent transition-colors">
            <Settings className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="px-4 py-6 space-y-3">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          return (
            <div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <Card
                className={`border-0 shadow-sm transition-all ${
                  !notification.read ? 'bg-primary/5' : ''
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${notification.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: notification.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="font-bold">{notification.title}</h3>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1.5" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground">{notification.time}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}
