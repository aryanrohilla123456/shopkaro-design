import { useState } from 'react';
import {
  Package, Clock, CheckCircle, XCircle, Eye, MessageSquare,
  FileText, Download, Copy, ChevronDown, ChevronUp, Shield
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';

interface Order {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  price: number;
  currency: string;
  fee: number;
  sellerId: string;
  sellerName: string;
  buyerId: string;
  buyerName: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  orderDate: Date;
  paymentMethod: string;
  transactionId: string;
  invoiceNumber: string;
  escrow: boolean;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    productId: '1',
    productTitle: 'iPhone 15 Pro Max 256GB',
    productImage: 'https://images.unsplash.com/photo-1726587912121-ea21fcc57ff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMFBybyUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzgwNjM4MTExfDA&ixlib=rb-4.1.0&q=80&w=400',
    price: 85000,
    fee: 1700,
    currency: 'AFN',
    sellerId: '1',
    sellerName: 'Ahmad Karimi',
    buyerId: '2',
    buyerName: 'Nasir Ahmadi',
    status: 'completed',
    orderDate: new Date('2026-05-30T10:22:00'),
    paymentMethod: 'M-Paisa (Roshan)',
    transactionId: 'TXN-AF-X7K9P2QR',
    invoiceNumber: 'INV-30052026',
    escrow: true
  },
  {
    id: 'ORD-002',
    productId: '2',
    productTitle: 'Toyota Corolla 2020',
    productImage: 'https://images.unsplash.com/photo-1623869675781-80aa31bfa4e6?w=400',
    price: 1250000,
    fee: 25000,
    currency: 'AFN',
    sellerId: '2',
    sellerName: 'Nasir Ahmadi',
    buyerId: '3',
    buyerName: 'Fatima Rezaei',
    status: 'processing',
    orderDate: new Date('2026-06-02T14:55:00'),
    paymentMethod: 'AzaPay (Azizi Bank)',
    transactionId: 'TXN-AF-M3TY8WLP',
    invoiceNumber: 'INV-02062026',
    escrow: true
  },
  {
    id: 'ORD-003',
    productId: '1',
    productTitle: 'MacBook Air M2 2024',
    productImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
    price: 95000,
    fee: 1900,
    currency: 'AFN',
    sellerId: '1',
    sellerName: 'Ahmad Karimi',
    buyerId: '3',
    buyerName: 'Hassan Ali',
    status: 'pending',
    orderDate: new Date('2026-06-03T09:10:00'),
    paymentMethod: 'Etisalat Money',
    transactionId: 'TXN-AF-B5CN1ZVX',
    invoiceNumber: 'INV-03062026',
    escrow: false
  },
  {
    id: 'ORD-004',
    productId: '3',
    productTitle: 'Canon EOS R6 Camera',
    productImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
    price: 175000,
    fee: 3500,
    currency: 'AFN',
    sellerId: '1',
    sellerName: 'Ahmad Karimi',
    buyerId: '4',
    buyerName: 'Yusuf Safi',
    status: 'cancelled',
    orderDate: new Date('2026-05-28T16:30:00'),
    paymentMethod: 'Kabul Bank Online',
    transactionId: 'TXN-AF-J2DL9NWM',
    invoiceNumber: 'INV-28052026',
    escrow: false
  },
  {
    id: 'ORD-005',
    productId: '1',
    productTitle: 'Samsung Galaxy S24 Ultra',
    productImage: 'https://images.unsplash.com/photo-1709114108061-7a3b648eba80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpUGhvbmUlMjAxNSUyMGNhbWVyYSUyMGNsb3NlJTIwdXAlMjBkZXRhaWx8ZW58MXx8fHwxNzgwNjM4MTIyfDA&ixlib=rb-4.1.0&q=80&w=400',
    price: 78000,
    fee: 1560,
    currency: 'AFN',
    sellerId: '3',
    sellerName: 'Fatima Rezaei',
    buyerId: '2',
    buyerName: 'Nasir Ahmadi',
    status: 'completed',
    orderDate: new Date('2026-05-25T11:45:00'),
    paymentMethod: 'Ghazanfar Bank',
    transactionId: 'TXN-AF-Q8FH4KST',
    invoiceNumber: 'INV-25052026',
    escrow: true
  }
];

function InvoiceModal({ order, onClose }: { order: Order; onClose: () => void }) {
  const total = order.price + order.fee;

  const handleDownload = () => {
    const text = [
      '========================================',
      '         AZIZAR MARKETPLACE             ',
      '      Payment Receipt & Invoice         ',
      '========================================',
      '',
      `Invoice No:    ${order.invoiceNumber}`,
      `Transaction:   ${order.transactionId}`,
      `Date:          ${order.orderDate.toLocaleString()}`,
      `Status:        PAID ✓`,
      '',
      '----------------------------------------',
      'BUYER INFORMATION',
      '----------------------------------------',
      `Name:          ${order.buyerName}`,
      '',
      '----------------------------------------',
      'ORDER DETAILS',
      '----------------------------------------',
      `Product:       ${order.productTitle}`,
      `Order ID:      ${order.id}`,
      `Seller:        ${order.sellerName}`,
      `Payment via:   ${order.paymentMethod}`,
      `Escrow:        ${order.escrow ? 'Yes (Protected)' : 'No'}`,
      '',
      '----------------------------------------',
      'PAYMENT BREAKDOWN',
      '----------------------------------------',
      `Subtotal:      ${order.price.toLocaleString()} AFN`,
      `Service Fee:   ${order.fee.toLocaleString()} AFN`,
      `Total Paid:    ${total.toLocaleString()} AFN`,
      '',
      '========================================',
      '  Thank you for shopping on AZIZAR!    ',
      "  Afghanistan's Trusted Marketplace    ",
      '========================================',
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.invoiceNumber}.txt`;
    a.click();
    toast.success('Invoice downloaded!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-background rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Invoice Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 rounded-t-xl text-white">
          <div className="flex items-center justify-between mb-1">
            <div>
              <h2 className="text-white text-lg font-bold">AZIZAR Marketplace</h2>
              <p className="text-green-100 text-sm">Payment Receipt & Invoice</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-white bg-white/20 rounded-full px-3 py-1">
                <CheckCircle className="size-4" />
                <span className="text-sm font-medium">PAID</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* Invoice meta */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Invoice No.</p>
              <p className="font-mono text-sm">{order.invoiceNumber}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Date</p>
              <p className="text-sm">{order.orderDate.toLocaleDateString()}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-2 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground flex-shrink-0">TXN:</p>
            <p className="font-mono text-xs flex-1 truncate">{order.transactionId}</p>
            <Button variant="ghost" size="sm" className="h-5 px-1" onClick={() => { navigator.clipboard.writeText(order.transactionId); toast.success('Copied!'); }}>
              <Copy className="size-3" />
            </Button>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Buyer</p>
              <p className="text-sm">{order.buyerName}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Seller</p>
              <p className="text-sm">{order.sellerName}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Product</p>
            <p className="text-sm">{order.productTitle}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Payment Method</p>
            <p className="text-sm">{order.paymentMethod}</p>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{order.price.toLocaleString()} {order.currency}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Service Fee (2%)</span>
              <span>{order.fee.toLocaleString()} {order.currency}</span>
            </div>
            {order.escrow && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Escrow Protection</span>
                <span>Free</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between items-center">
              <span className="font-medium">Total Paid</span>
              <span className="text-xl text-green-600">{(order.price + order.fee).toLocaleString()} {order.currency}</span>
            </div>
          </div>

          {order.escrow && (
            <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg text-xs text-blue-700">
              <Shield className="size-3 shrink-0" />
              <span>Escrow protected transaction</span>
            </div>
          )}

          <div className="text-center pt-2 border-t border-dashed text-xs text-muted-foreground">
            <p>Thank you for shopping on AZIZAR!</p>
            <p>Afghanistan's Trusted Marketplace</p>
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="outline" className="flex-1" onClick={handleDownload}>
              <Download className="size-4 mr-2" />
              Download
            </Button>
            <Button className="flex-1" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OrderHistoryPage({ onNavigate }: { onNavigate: (page: string, data?: any) => void }) {
  const [orders] = useState<Order[]>(mockOrders);
  const [filter, setFilter] = useState<'all' | 'pending' | 'processing' | 'completed' | 'cancelled'>('all');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending': return <Clock className="size-4" />;
      case 'processing': return <Package className="size-4" />;
      case 'completed': return <CheckCircle className="size-4" />;
      case 'cancelled': return <XCircle className="size-4" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'processing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
    }
  };

  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);
  const counts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    completed: orders.filter(o => o.status === 'completed').length,
    cancelled: orders.filter(o => o.status === 'cancelled').length
  };

  return (
    <div className="space-y-6">
      {invoiceOrder && <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />}

      <div>
        <h1>Order History</h1>
        <p className="text-muted-foreground">Track and manage your purchases</p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Orders', value: counts.all, color: 'text-foreground' },
          { label: 'Completed', value: counts.completed, color: 'text-green-600' },
          { label: 'Processing', value: counts.processing, color: 'text-blue-600' },
          { label: 'Pending', value: counts.pending, color: 'text-yellow-600' }
        ].map(s => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="completed">Done</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="space-y-4 mt-6">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <Package className="size-16 text-muted-foreground mb-4" />
                <h2 className="mb-2">No orders found</h2>
                <p className="text-muted-foreground mb-6">
                  {filter === 'all' ? "You haven't placed any orders yet" : `No ${filter} orders`}
                </p>
                <Button onClick={() => onNavigate('products')}>Start Shopping</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <Card key={order.id} className={order.status === 'completed' ? 'border-green-200' : ''}>
                  <CardContent className="p-0">
                    {/* Main row */}
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-medium text-sm">Order #{order.id}</p>
                          <p className="text-xs text-muted-foreground">
                            {order.orderDate.toLocaleDateString()} · {order.orderDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {order.status === 'completed' && (
                            <div className="flex items-center gap-1 text-green-600 text-xs font-medium">
                              <CheckCircle className="size-4 fill-green-100" />
                              <span>Paid</span>
                            </div>
                          )}
                          <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full border font-medium ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div
                          className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden cursor-pointer"
                          onClick={() => onNavigate('product-detail', { productId: order.productId })}
                        >
                          <img src={order.productImage} alt={order.productTitle} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3
                            className="text-sm mb-1 cursor-pointer hover:text-primary truncate"
                            onClick={() => onNavigate('product-detail', { productId: order.productId })}
                          >
                            {order.productTitle}
                          </h3>
                          <p className="text-xs text-muted-foreground mb-1">Seller: {order.sellerName}</p>
                          <p className="text-sm text-primary font-medium">{order.price.toLocaleString()} {order.currency}</p>
                          <p className="text-xs text-muted-foreground">via {order.paymentMethod}</p>
                          {order.escrow && (
                            <div className="flex items-center gap-1 text-xs text-blue-600 mt-1">
                              <Shield className="size-3" />
                              <span>Escrow protected</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Actions */}
                    <div className="p-3 flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" onClick={() => onNavigate('product-detail', { productId: order.productId })}>
                        <Eye className="size-3 mr-1" />
                        Product
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => onNavigate('messages')}>
                        <MessageSquare className="size-3 mr-1" />
                        Message
                      </Button>
                      {(order.status === 'completed' || order.status === 'processing') && (
                        <Button variant="outline" size="sm" onClick={() => setInvoiceOrder(order)}>
                          <FileText className="size-3 mr-1" />
                          Invoice
                        </Button>
                      )}
                      {order.status === 'completed' && (
                        <Button size="sm" onClick={() => onNavigate('profile', { userId: order.sellerId })}>
                          Leave Review
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-auto"
                        onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                      >
                        {expandedOrder === order.id ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                      </Button>
                    </div>

                    {/* Expanded transaction details */}
                    {expandedOrder === order.id && (
                      <div className="px-4 pb-4 pt-0 bg-muted/30">
                        <Separator className="mb-3" />
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <p className="text-muted-foreground">Invoice No.</p>
                            <p className="font-mono">{order.invoiceNumber}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Transaction ID</p>
                            <div className="flex items-center gap-1">
                              <p className="font-mono truncate">{order.transactionId}</p>
                              <button onClick={() => { navigator.clipboard.writeText(order.transactionId); toast.success('Copied!'); }}>
                                <Copy className="size-3 text-muted-foreground hover:text-foreground" />
                              </button>
                            </div>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Subtotal</p>
                            <p>{order.price.toLocaleString()} AFN</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Service Fee</p>
                            <p>{order.fee.toLocaleString()} AFN</p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-muted-foreground">Total Paid</p>
                            <p className="text-green-600 font-medium">{(order.price + order.fee).toLocaleString()} AFN</p>
                          </div>
                        </div>
                      </div>
                    )}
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
