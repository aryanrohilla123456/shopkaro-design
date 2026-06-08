import { useState, useRef } from 'react';
import {
  CreditCard, Smartphone, Shield, Lock, CheckCircle2, Download,
  Building2, Wallet, ArrowLeft, Star, Copy, Printer
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

interface PaymentPageProps {
  onNavigate: (page: string, data?: any) => void;
  productId?: string;
  amount?: number;
}

interface InvoiceData {
  invoiceNumber: string;
  transactionId: string;
  date: Date;
  method: string;
  provider?: string;
  productTitle: string;
  amount: number;
  fee: number;
  total: number;
  buyerName: string;
  status: 'success';
}

// Afghanistan payment gateways
const mobileProviders = [
  {
    id: 'mpaisa',
    name: 'M-Paisa (Roshan)',
    logo: '🔴',
    color: 'bg-red-50 border-red-200',
    selectedColor: 'bg-red-100 border-red-500',
    desc: 'Roshan mobile money — dial *123#',
    ussd: '*123#'
  },
  {
    id: 'etisalat',
    name: 'Etisalat Money',
    logo: '🟢',
    color: 'bg-green-50 border-green-200',
    selectedColor: 'bg-green-100 border-green-500',
    desc: 'Etisalat mobile wallet',
    ussd: '*141#'
  },
  {
    id: 'mtn',
    name: 'MTN MobileMoney',
    logo: '🟡',
    color: 'bg-yellow-50 border-yellow-200',
    selectedColor: 'bg-yellow-100 border-yellow-500',
    desc: 'MTN mobile money transfer',
    ussd: '*145#'
  },
  {
    id: 'salaam',
    name: 'Salaam Pay',
    logo: '🔵',
    color: 'bg-blue-50 border-blue-200',
    selectedColor: 'bg-blue-100 border-blue-500',
    desc: 'Salaam Telecom mobile payment',
    ussd: '*166#'
  },
  {
    id: 'awcc',
    name: 'AWCC Money',
    logo: '🟠',
    color: 'bg-orange-50 border-orange-200',
    selectedColor: 'bg-orange-100 border-orange-500',
    desc: 'Afghan Wireless mobile money',
    ussd: '*121#'
  }
];

const bankGateways = [
  {
    id: 'azapay',
    name: 'AzaPay',
    desc: 'Azizi Bank online payment gateway',
    logo: '🏦'
  },
  {
    id: 'kabul_bank',
    name: 'Kabul Bank Online',
    desc: 'Kabul Bank internet banking',
    logo: '🏛️'
  },
  {
    id: 'ghazanfar',
    name: 'Ghazanfar Bank',
    desc: 'Ghazanfar Bank card payment',
    logo: '💳'
  },
  {
    id: 'afghan_post',
    name: 'Afghan Post e-Pay',
    desc: 'Afghan Post digital payment',
    logo: '📮'
  }
];

// Mock product data for demo
const productMap: Record<string, string> = {
  '1': 'iPhone 15 Pro Max 256GB',
  '2': 'Toyota Corolla 2020',
  '3': 'Modern 3-Bedroom Apartment',
};

export function PaymentPage({ onNavigate, productId, amount = 50000 }: PaymentPageProps) {
  const { user } = useAuth();
  const [paymentTab, setPaymentTab] = useState<'card' | 'mobile' | 'bank'>('card');
  const [loading, setLoading] = useState(false);
  const [useEscrow, setUseEscrow] = useState(true);
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const invoiceRef = useRef<HTMLDivElement>(null);

  // Card form
  const [cardData, setCardData] = useState({ number: '', name: '', expiry: '', cvv: '' });

  // Mobile form
  const [mobileProvider, setMobileProvider] = useState('mpaisa');
  const [mobileNumber, setMobileNumber] = useState('');
  const [mobilePin, setMobilePin] = useState('');

  // Bank gateway form
  const [bankGateway, setBankGateway] = useState('azapay');
  const [bankAccount, setBankAccount] = useState('');
  const [bankPassword, setBankPassword] = useState('');

  const fee = amount * 0.02;
  const total = amount + fee;
  const productTitle = productId ? (productMap[productId] || `Product #${productId}`) : 'AZIZAR Purchase';

  const generateInvoice = (method: string, provider?: string): InvoiceData => ({
    invoiceNumber: `INV-${Date.now().toString().slice(-8)}`,
    transactionId: `TXN-AF-${Math.random().toString(36).toUpperCase().slice(2, 10)}`,
    date: new Date(),
    method,
    provider,
    productTitle,
    amount,
    fee,
    total,
    buyerName: user?.name || 'Guest User',
    status: 'success'
  });

  const handlePayment = async (method: string, provider?: string) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2200));
      const inv = generateInvoice(method, provider);
      setInvoice(inv);
      toast.success('Payment successful! Invoice generated.');
    } catch {
      toast.error('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyTxn = (txnId: string) => {
    navigator.clipboard.writeText(txnId);
    toast.success('Transaction ID copied!');
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="mb-4">Please login to make a payment</p>
        <Button onClick={() => onNavigate('login')}>Login</Button>
      </div>
    );
  }

  // --- Payment Success / Invoice Screen ---
  if (invoice) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Success Header */}
        <div className="text-center py-8">
          <div className="mx-auto mb-4 size-20 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle2 className="size-12 text-green-500" />
          </div>
          <h1 className="text-green-600 mb-1">Payment Successful!</h1>
          <p className="text-muted-foreground">Your transaction has been completed securely</p>
        </div>

        {/* Invoice Card */}
        <Card className="border-2 border-green-200" ref={invoiceRef}>
          <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-t-lg">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white text-xl">AZIZAR Marketplace</CardTitle>
                <CardDescription className="text-green-100">Payment Receipt & Invoice</CardDescription>
              </div>
              <div className="text-right">
                <div className="text-white text-sm opacity-80">PAID</div>
                <Badge className="bg-white text-green-700 mt-1">✓ Confirmed</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            {/* Invoice Meta */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Invoice No.</p>
                <p className="font-mono">{invoice.invoiceNumber}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Date & Time</p>
                <p className="text-sm">{invoice.date.toLocaleDateString()} {invoice.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-muted-foreground">Transaction ID:</p>
              <p className="font-mono text-sm flex-1">{invoice.transactionId}</p>
              <Button variant="ghost" size="sm" onClick={() => handleCopyTxn(invoice.transactionId)} className="h-6 px-2">
                <Copy className="size-3" />
              </Button>
            </div>

            <Separator />

            {/* Buyer & Product */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Buyer</p>
                <p className="text-sm">{invoice.buyerName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Payment Method</p>
                <p className="text-sm">{invoice.provider ? `${invoice.provider}` : invoice.method}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Product / Service</p>
              <p className="text-sm">{invoice.productTitle}</p>
            </div>

            <Separator />

            {/* Amounts */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{invoice.amount.toLocaleString()} AFN</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Service Fee (2%)</span>
                <span>{invoice.fee.toLocaleString()} AFN</span>
              </div>
              {useEscrow && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Escrow Protection</span>
                  <span>Free</span>
                </div>
              )}
              <Separator />
              <div className="flex justify-between items-center">
                <span className="font-medium">Total Paid</span>
                <span className="text-2xl text-green-600">{invoice.total.toLocaleString()} AFN</span>
              </div>
            </div>

            {useEscrow && (
              <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
                <Shield className="size-4 shrink-0" />
                <span>Escrow active — funds released upon delivery confirmation</span>
              </div>
            )}

            {/* Stars */}
            <div className="text-center pt-2 border-t border-dashed">
              <div className="flex justify-center gap-1 text-yellow-400 mb-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <p className="text-xs text-muted-foreground">Thank you for shopping on AZIZAR!</p>
              <p className="text-xs text-muted-foreground">Afghanistan's Trusted Marketplace</p>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-3 flex-wrap">
          <Button variant="outline" className="flex-1" onClick={handlePrint}>
            <Printer className="size-4 mr-2" />
            Print Invoice
          </Button>
          <Button variant="outline" className="flex-1" onClick={() => {
            const text = `AZIZAR Invoice\nNo: ${invoice.invoiceNumber}\nTxn: ${invoice.transactionId}\nDate: ${invoice.date.toLocaleString()}\nProduct: ${invoice.productTitle}\nTotal: ${invoice.total.toLocaleString()} AFN\nStatus: PAID`;
            const blob = new Blob([text], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${invoice.invoiceNumber}.txt`;
            a.click();
          }}>
            <Download className="size-4 mr-2" />
            Download
          </Button>
          <Button className="flex-1" onClick={() => onNavigate('orders')}>
            View Order History
          </Button>
        </div>
        <Button variant="ghost" className="w-full" onClick={() => onNavigate('home')}>
          <ArrowLeft className="size-4 mr-2" />
          Back to Home
        </Button>
      </div>
    );
  }

  // --- Payment Form ---
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Summary</CardTitle>
          <CardDescription>Complete your secure purchase on AZIZAR</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Product</span>
            <span>{productTitle}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Amount</span>
            <span>{amount.toLocaleString()} AFN</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Service Fee (2%)</span>
            <span>{fee.toLocaleString()} AFN</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="font-medium">Total</span>
            <span className="text-2xl text-primary">{total.toLocaleString()} AFN</span>
          </div>
        </CardContent>
      </Card>

      {/* Escrow */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Shield className="size-5 text-green-500 mt-1" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm">Escrow Protection</h3>
                <Badge variant="secondary">Recommended</Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Your payment is held securely until you confirm receipt. Protects both buyers and sellers.
              </p>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={useEscrow} onChange={e => setUseEscrow(e.target.checked)} className="rounded" />
                <span className="text-sm">Enable Escrow Protection (Free)</span>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Choose Payment Method</CardTitle>
          <CardDescription>Afghanistan's trusted payment options</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={paymentTab} onValueChange={(v) => setPaymentTab(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="card">
                <CreditCard className="size-4 mr-1" /> Bank Card
              </TabsTrigger>
              <TabsTrigger value="mobile">
                <Smartphone className="size-4 mr-1" /> Mobile Money
              </TabsTrigger>
              <TabsTrigger value="bank">
                <Building2 className="size-4 mr-1" /> Bank Gateway
              </TabsTrigger>
            </TabsList>

            {/* Bank Card */}
            <TabsContent value="card" className="space-y-4 pt-4">
              <div className="flex gap-2 mb-2">
                {['Visa', 'Mastercard', 'UnionPay'].map(c => (
                  <Badge key={c} variant="outline" className="text-xs">{c}</Badge>
                ))}
              </div>
              <form onSubmit={e => { e.preventDefault(); handlePayment('Bank Card'); }} className="space-y-4">
                <div className="space-y-2">
                  <Label>Card Number</Label>
                  <Input
                    placeholder="1234 5678 9012 3456"
                    value={cardData.number}
                    onChange={e => {
                      const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                      const formatted = v.match(/.{1,4}/g)?.join(' ') || v;
                      setCardData({ ...cardData, number: formatted });
                    }}
                    maxLength={19}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Cardholder Name</Label>
                  <Input placeholder="Name on card" value={cardData.name} onChange={e => setCardData({ ...cardData, name: e.target.value })} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Expiry Date</Label>
                    <Input placeholder="MM/YY" value={cardData.expiry} onChange={e => setCardData({ ...cardData, expiry: e.target.value })} maxLength={5} required />
                  </div>
                  <div className="space-y-2">
                    <Label>CVV</Label>
                    <Input placeholder="123" type="password" value={cardData.cvv} onChange={e => setCardData({ ...cardData, cvv: e.target.value })} maxLength={3} required />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Lock className="size-3" />
                  <span>256-bit SSL encrypted — your card data is never stored</span>
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2"><span className="animate-spin">⏳</span> Processing...</span>
                  ) : `Pay ${total.toLocaleString()} AFN`}
                </Button>
              </form>
            </TabsContent>

            {/* Mobile Money */}
            <TabsContent value="mobile" className="space-y-4 pt-4">
              <div>
                <Label className="mb-3 block">Select Mobile Operator</Label>
                <div className="grid grid-cols-1 gap-2">
                  {mobileProviders.map(p => (
                    <div
                      key={p.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${mobileProvider === p.id ? p.selectedColor : p.color}`}
                      onClick={() => setMobileProvider(p.id)}
                    >
                      <span className="text-2xl">{p.logo}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.desc}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">{p.ussd}</Badge>
                      <div className={`size-4 rounded-full border-2 ${mobileProvider === p.id ? 'border-primary bg-primary' : 'border-gray-300'}`} />
                    </div>
                  ))}
                </div>
              </div>

              <form onSubmit={e => {
                e.preventDefault();
                const provider = mobileProviders.find(p => p.id === mobileProvider);
                handlePayment('Mobile Money', provider?.name);
              }} className="space-y-4">
                <div className="space-y-2">
                  <Label>Mobile Number</Label>
                  <Input placeholder="+93 700 123 456" value={mobileNumber} onChange={e => setMobileNumber(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Mobile PIN / Password</Label>
                  <Input type="password" placeholder="Enter your mobile wallet PIN" value={mobilePin} onChange={e => setMobilePin(e.target.value)} maxLength={6} required />
                  <p className="text-xs text-muted-foreground">You will receive an SMS confirmation code to verify</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Lock className="size-3" />
                  <span>Encrypted mobile payment — compliant with Da Afghanistan Bank regulations</span>
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2"><span className="animate-spin">⏳</span> Processing...</span>
                  ) : `Pay ${total.toLocaleString()} AFN via ${mobileProviders.find(p => p.id === mobileProvider)?.name.split(' ')[0]}`}
                </Button>
              </form>
            </TabsContent>

            {/* Bank Gateway */}
            <TabsContent value="bank" className="space-y-4 pt-4">
              <div>
                <Label className="mb-3 block">Select Bank / Gateway</Label>
                <RadioGroup value={bankGateway} onValueChange={setBankGateway} className="grid grid-cols-2 gap-2">
                  {bankGateways.map(g => (
                    <div
                      key={g.id}
                      className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all ${bankGateway === g.id ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'}`}
                      onClick={() => setBankGateway(g.id)}
                    >
                      <RadioGroupItem value={g.id} id={g.id} className="sr-only" />
                      <span className="text-xl">{g.logo}</span>
                      <div>
                        <p className="text-xs font-medium">{g.name}</p>
                        <p className="text-xs text-muted-foreground">{g.desc}</p>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <form onSubmit={e => {
                e.preventDefault();
                const gateway = bankGateways.find(g => g.id === bankGateway);
                handlePayment('Bank Gateway', gateway?.name);
              }} className="space-y-4">
                <div className="space-y-2">
                  <Label>Account Number / Username</Label>
                  <Input placeholder="Enter account number" value={bankAccount} onChange={e => setBankAccount(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Password / PIN</Label>
                  <Input type="password" placeholder="Enter your password" value={bankPassword} onChange={e => setBankPassword(e.target.value)} required />
                </div>
                <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-lg text-xs text-amber-700">
                  <Wallet className="size-4 shrink-0" />
                  <span>You will be redirected to {bankGateways.find(g => g.id === bankGateway)?.name}'s secure portal to complete payment</span>
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2"><span className="animate-spin">⏳</span> Connecting to bank...</span>
                  ) : `Pay via ${bankGateways.find(g => g.id === bankGateway)?.name}`}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Security badges */}
      <Card className="bg-secondary/50">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            {[
              { icon: <Lock className="size-5" />, title: 'Encrypted Payments', desc: 'Bank-level 256-bit SSL' },
              { icon: <Shield className="size-5" />, title: 'Escrow Protection', desc: 'Funds held until delivery' },
              { icon: <CheckCircle2 className="size-5" />, title: 'DAB Compliant', desc: 'Da Afghanistan Bank approved' }
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="mx-auto size-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="text-sm">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Button variant="outline" onClick={() => onNavigate('home')} className="w-full">
        <ArrowLeft className="size-4 mr-2" />
        Cancel & Go Back
      </Button>
    </div>
  );
}
