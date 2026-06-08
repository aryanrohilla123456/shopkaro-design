import { motion } from 'motion/react';
import { ChevronLeft, Package, Truck, CheckCircle2, Clock } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

interface MyOrdersScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

const orders = [
  {
    id: 'ORD-AB123',
    product: {
      title: 'iPhone 15 Pro Max 256GB',
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=1080',
      seller: 'TechStore KBL',
    },
    status: 'shipped',
    statusText: 'In Transit',
    date: '2024-06-05',
    total: 85075,
    estimatedDelivery: '2024-06-08',
  },
  {
    id: 'ORD-XY789',
    product: {
      title: 'Samsung Galaxy S24',
      image: 'https://images.unsplash.com/photo-1603184017968-953f59cd2e37?w=1080',
      seller: 'Mobile Hub',
    },
    status: 'delivered',
    statusText: 'Delivered',
    date: '2024-06-01',
    total: 72000,
    deliveredOn: '2024-06-04',
  },
  {
    id: 'ORD-CD456',
    product: {
      title: 'Designer Jacket',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1080',
      seller: 'Fashion Boutique',
    },
    status: 'processing',
    statusText: 'Processing',
    date: '2024-06-06',
    total: 4500,
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'processing':
      return Clock;
    case 'shipped':
      return Truck;
    case 'delivered':
      return CheckCircle2;
    default:
      return Package;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'processing':
      return '#FFA502';
    case 'shipped':
      return '#6C5CE7';
    case 'delivered':
      return '#00D4AA';
    default:
      return '#6C757D';
  }
};

export default function MyOrdersScreen({ onNavigate }: MyOrdersScreenProps) {
  const filterOrders = (status: string) => {
    if (status === 'all') return orders;
    return orders.filter(order => order.status === status);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b px-4 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('profile')}
            className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">My Orders</h1>
            <p className="text-sm text-muted-foreground">{orders.length} orders</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-6">
        <Tabs defaultValue="all">
          <TabsList className="w-full mb-6">
            <TabsTrigger value="all" className="flex-1">
              All
            </TabsTrigger>
            <TabsTrigger value="processing" className="flex-1">
              Processing
            </TabsTrigger>
            <TabsTrigger value="shipped" className="flex-1">
              Shipped
            </TabsTrigger>
            <TabsTrigger value="delivered" className="flex-1">
              Delivered
            </TabsTrigger>
          </TabsList>

          {['all', 'processing', 'shipped', 'delivered'].map(tab => (
            <TabsContent key={tab} value={tab}>
              <div className="space-y-4">
                {filterOrders(tab).map((order, index) => {
                  const StatusIcon = getStatusIcon(order.status);
                  const statusColor = getStatusColor(order.status);

                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * index }}
                    >
                      <Card className="border-0 shadow-sm">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="font-bold">{order.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.date).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge
                              style={{
                                backgroundColor: `${statusColor}15`,
                                color: statusColor,
                                border: 'none',
                              }}
                            >
                              {order.statusText}
                            </Badge>
                          </div>

                          <div className="flex gap-4 mb-4">
                            <img
                              src={order.product.image}
                              alt={order.product.title}
                              className="w-20 h-20 object-cover rounded-xl"
                            />
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1 line-clamp-2">
                                {order.product.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mb-2">
                                {order.product.seller}
                              </p>
                              <p className="font-bold text-primary">
                                ${order.total.toLocaleString()}
                              </p>
                            </div>
                          </div>

                          {order.status === 'shipped' && order.estimatedDelivery && (
                            <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/5 mb-4">
                              <StatusIcon className="w-5 h-5 text-primary" />
                              <p className="text-sm">
                                Estimated delivery:{' '}
                                <span className="font-semibold">
                                  {new Date(order.estimatedDelivery).toLocaleDateString()}
                                </span>
                              </p>
                            </div>
                          )}

                          {order.status === 'delivered' && order.deliveredOn && (
                            <div className="flex items-center gap-2 p-3 rounded-xl bg-green-50 mb-4">
                              <StatusIcon className="w-5 h-5 text-green-600" />
                              <p className="text-sm">
                                Delivered on{' '}
                                <span className="font-semibold">
                                  {new Date(order.deliveredOn).toLocaleDateString()}
                                </span>
                              </p>
                            </div>
                          )}

                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1 rounded-full">
                              Track Order
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 rounded-full">
                              View Details
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
