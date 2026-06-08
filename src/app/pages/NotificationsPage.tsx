import { useState } from 'react';
import { Bell, MessageSquare, DollarSign, Star, Package, Check, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

interface Notification {
  id: string;
  type: 'message' | 'payment' | 'review' | 'order';
  title: string;
  description: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'message',
    title: 'New message from Nasir Ahmadi',
    description: 'سلام، این گوشی هنوز موجود است؟',
    timestamp: new Date('2026-06-03T14:30:00'),
    read: false,
    actionUrl: 'messages'
  },
  {
    id: '2',
    type: 'payment',
    title: 'Payment received',
    description: 'You received 85,000 AFN for iPhone 15 Pro Max',
    timestamp: new Date('2026-06-03T10:15:00'),
    read: false,
    actionUrl: 'admin'
  },
  {
    id: '3',
    type: 'review',
    title: 'New review received',
    description: 'Hassan Ali left you a 5-star review',
    timestamp: new Date('2026-06-02T18:20:00'),
    read: true,
    actionUrl: 'profile'
  },
  {
    id: '4',
    type: 'order',
    title: 'Product sold',
    description: 'Your MacBook Air M2 has been sold',
    timestamp: new Date('2026-06-02T12:00:00'),
    read: true,
    actionUrl: 'admin'
  },
  {
    id: '5',
    type: 'message',
    title: 'New message from Fatima Rezaei',
    description: 'Can you provide more photos of the MacBook?',
    timestamp: new Date('2026-06-01T16:45:00'),
    read: true,
    actionUrl: 'messages'
  }
];

export function NotificationsPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'message':
        return <MessageSquare className="size-5" />;
      case 'payment':
        return <DollarSign className="size-5" />;
      case 'review':
        return <Star className="size-5" />;
      case 'order':
        return <Package className="size-5" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filteredNotifications = filter === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Notifications</h1>
          <p className="text-muted-foreground">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={markAllAsRead}>
            <Check className="size-4 mr-2" />
            Mark all as read
          </Button>
        )}
      </div>

      <Tabs value={filter} onValueChange={(v) => setFilter(v as 'all' | 'unread')}>
        <TabsList>
          <TabsTrigger value="all">
            All ({notifications.length})
          </TabsTrigger>
          <TabsTrigger value="unread">
            Unread ({unreadCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="space-y-4 mt-6">
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Bell className="size-16 text-muted-foreground mb-4" />
                <h2 className="mb-2">No notifications</h2>
                <p className="text-muted-foreground">
                  {filter === 'unread' ? 'You have no unread notifications' : 'You have no notifications yet'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {filteredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`cursor-pointer transition-colors ${
                    !notification.read ? 'bg-secondary/50' : ''
                  }`}
                  onClick={() => {
                    if (!notification.read) {
                      markAsRead(notification.id);
                    }
                    if (notification.actionUrl) {
                      onNavigate(notification.actionUrl);
                    }
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 size-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className="font-medium">{notification.title}</p>
                          {!notification.read && (
                            <Badge variant="default" className="ml-auto flex-shrink-0">New</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                          {notification.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-muted-foreground">
                            {notification.timestamp.toLocaleDateString()} at{' '}
                            {notification.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNotification(notification.id);
                            }}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
