export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  category: string;
  condition: 'new' | 'used';
  location: string;
  sellerId: string;
  sellerName: string;
  sellerRating: number;
  sellerAvatar?: string;
  createdAt: Date;
  views: number;
  isFeatured?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  recipientId: string;
  productId?: string;
  productTitle?: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  targetId: string;
  rating: number;
  comment: string;
  timestamp: Date;
}

export const categories = [
  { id: 'electronics', name: 'Electronics', nameFA: 'الکترونیک', namePS: 'بریښنایی توکي', icon: 'Smartphone' },
  { id: 'vehicles', name: 'Vehicles', nameFA: 'وسایل نقلیه', namePS: 'موټرونه', icon: 'Car' },
  { id: 'property', name: 'Property', nameFA: 'املاک', namePS: 'ملکیتونه', icon: 'Home' },
  { id: 'fashion', name: 'Fashion', nameFA: 'مد و پوشاک', namePS: 'فیشن', icon: 'ShoppingBag' },
  { id: 'furniture', name: 'Furniture', nameFA: 'مبلمان', namePS: 'فرنیچر', icon: 'Sofa' },
  { id: 'services', name: 'Services', nameFA: 'خدمات', namePS: 'خدمتونه', icon: 'Briefcase' },
  { id: 'books', name: 'Books', nameFA: 'کتاب', namePS: 'کتابونه', icon: 'Book' },
  { id: 'sports', name: 'Sports', nameFA: 'ورزش', namePS: 'سپورت', icon: 'Dumbbell' }
];

export const mockProducts: Product[] = [
  {
    id: '1',
    title: 'iPhone 15 Pro Max 256GB',
    description: 'Brand new iPhone 15 Pro Max with 256GB storage. Natural Titanium color. Comes with original box and accessories.',
    price: 85000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1726587912121-ea21fcc57ff8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMFBybyUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzgwNjM4MTExfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1710023038502-ba80a70a9f53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMGJveCUyMHVuYm94aW5nJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzgwNjM4MTE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1726839662758-e3b5da59b0fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpUGhvbmUlMjAxNSUyMGJveCUyMHVuYm94aW5nJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzgwNjM4MTE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1726839662712-83fadeddecff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpUGhvbmUlMjAxNSUyMGJveCUyMHVuYm94aW5nJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzgwNjM4MTE2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1716487637579-08069dd12c93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpUGhvbmUlMjAxNSUyMGNhbWVyYSUyMGNsb3NlJTIwdXAlMjBkZXRhaWx8ZW58MXx8fHwxNzgwNjM4MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1695823018812-c684c980ede6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxpUGhvbmUlMjAxNSUyMGNhbWVyYSUyMGNsb3NlJTIwdXAlMjBkZXRhaWx8ZW58MXx8fHwxNzgwNjM4MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1727079513748-d03e7b8c8947?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxpUGhvbmUlMjAxNSUyMFBybyUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzgwNjM4MTExfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1695048132832-b41495f12eb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxpUGhvbmUlMjAxNSUyMFBybyUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzgwNjM4MTExfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxpUGhvbmUlMjAxNSUyMFBybyUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzgwNjM4MTExfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1709114108061-7a3b648eba80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpUGhvbmUlMjAxNSUyMGNhbWVyYSUyMGNsb3NlJTIwdXAlMjBkZXRhaWx8ZW58MXx8fHwxNzgwNjM4MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    category: 'electronics',
    condition: 'new',
    location: 'Kabul, Afghanistan',
    sellerId: '1',
    sellerName: 'Ahmad Karimi',
    sellerRating: 4.8,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
    createdAt: new Date('2026-05-20'),
    views: 234,
    isFeatured: true
  },
  {
    id: '2',
    title: 'Toyota Corolla 2020',
    description: 'Excellent condition Toyota Corolla 2020. Only 45,000 km driven. Full service history available.',
    price: 1250000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1623869675781-80aa31bfa4e6?w=800',
      'https://images.unsplash.com/photo-1638618164682-12b986ec2a75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUb3lvdGElMjBDb3JvbGxhJTIwY2FyJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzgwNjM4MTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxUb3lvdGElMjBDb3JvbGxhJTIwY2FyJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzgwNjM4MTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1777452483383-aac463d54a0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxUb3lvdGElMjBDb3JvbGxhJTIwaW50ZXJpb3IlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzgwNjM4MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1600033562504-1fcb422f63cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUb3lvdGElMjBDb3JvbGxhJTIwaW50ZXJpb3IlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzgwNjM4MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1762171696586-e03dabfa81cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxUb3lvdGElMjBDb3JvbGxhJTIwaW50ZXJpb3IlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzgwNjM4MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1669109777226-73e0ce597658?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxUb3lvdGElMjBDb3JvbGxhJTIwY2FyJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzgwNjM4MTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
      'https://images.unsplash.com/photo-1628578748111-09f0b9ff9827?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxUb3lvdGElMjBDb3JvbGxhJTIwY2FyJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzgwNjM4MTE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1624951352908-3579b7df9c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxUb3lvdGElMjBDb3JvbGxhJTIwY2FyJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzgwNjM4MTE1fDA&ixlib=rb-4.1.0&q=80&w=1080'
    ],
    category: 'vehicles',
    condition: 'used',
    location: 'Herat, Afghanistan',
    sellerId: '2',
    sellerName: 'Nasir Ahmadi',
    sellerRating: 4.9,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir',
    createdAt: new Date('2026-05-18'),
    views: 456,
    isFeatured: true
  },
  {
    id: '3',
    title: 'Modern 3-Bedroom Apartment',
    description: 'Spacious 3-bedroom apartment in the heart of Kabul. 120 sqm with modern amenities.',
    price: 3500000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'
    ],
    category: 'property',
    condition: 'new',
    location: 'Kabul, Afghanistan',
    sellerId: '3',
    sellerName: 'Fatima Rezaei',
    sellerRating: 4.7,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    createdAt: new Date('2026-05-15'),
    views: 789,
    isFeatured: true
  },
  {
    id: '4',
    title: 'Samsung 65" 4K Smart TV',
    description: 'Brand new Samsung 65 inch 4K UHD Smart TV. Crystal clear display with HDR support.',
    price: 65000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
      'https://images.unsplash.com/photo-1571583520274-38e1f0f1c16c?w=800'
    ],
    category: 'electronics',
    condition: 'new',
    location: 'Mazar-i-Sharif, Afghanistan',
    sellerId: '4',
    sellerName: 'Hassan Ali',
    sellerRating: 4.6,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan',
    createdAt: new Date('2026-05-22'),
    views: 156
  },
  {
    id: '5',
    title: 'Designer Sofa Set',
    description: 'Luxury 3+2 seater sofa set in excellent condition. Only 6 months old.',
    price: 45000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmdXJuaXR1cmUlMjBsaXZpbmclMjByb29tfGVufDF8fHx8MTc4MDU3NjUwOHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'
    ],
    category: 'furniture',
    condition: 'used',
    location: 'Kandahar, Afghanistan',
    sellerId: '5',
    sellerName: 'Bilal Shah',
    sellerRating: 4.5,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal',
    createdAt: new Date('2026-05-25'),
    views: 98
  },
  {
    id: '6',
    title: 'MacBook Air M2 2024',
    description: 'Like new MacBook Air with M2 chip. 16GB RAM, 512GB SSD. Space Gray.',
    price: 95000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGRlc2t8ZW58MXx8fHwxNzgwNTA5Mzk5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=800',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800'
    ],
    category: 'electronics',
    condition: 'used',
    location: 'Kabul, Afghanistan',
    sellerId: '1',
    sellerName: 'Ahmad Karimi',
    sellerRating: 4.8,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
    createdAt: new Date('2026-05-28'),
    views: 267
  },
  {
    id: '7',
    title: 'Honda Motorcycle 2022',
    description: 'Honda CB 150R in perfect condition. Regular maintenance, low mileage.',
    price: 185000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1588627541420-fce3f661b779?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RvcmN5Y2xlJTIwbW90b3JiaWtlJTIwdmVoaWNsZXxlbnwxfHx8fDE3ODA1NzY1MDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800',
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800'
    ],
    category: 'vehicles',
    condition: 'used',
    location: 'Kabul, Afghanistan',
    sellerId: '2',
    sellerName: 'Nasir Ahmadi',
    sellerRating: 4.9,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir',
    createdAt: new Date('2026-06-01'),
    views: 123,
    isFeatured: false
  },
  {
    id: '8',
    title: 'Men\'s Designer Jacket',
    description: 'Premium quality leather jacket, size L. Perfect for winter season.',
    price: 12500,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBhcHBhcmVsfGVufDF8fHx8MTc4MDU3NTM5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800'
    ],
    category: 'fashion',
    condition: 'new',
    location: 'Herat, Afghanistan',
    sellerId: '4',
    sellerName: 'Hassan Ali',
    sellerRating: 4.6,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan',
    createdAt: new Date('2026-06-02'),
    views: 89
  },
  {
    id: '9',
    title: 'Medical Books Collection',
    description: 'Complete set of medical textbooks for students. Excellent condition.',
    price: 8500,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGxpYnJhcnklMjBlZHVjYXRpb258ZW58MXx8fHwxNzgwNDEwMDgyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800'
    ],
    category: 'books',
    condition: 'used',
    location: 'Kabul, Afghanistan',
    sellerId: '3',
    sellerName: 'Fatima Rezaei',
    sellerRating: 4.7,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    createdAt: new Date('2026-06-01'),
    views: 67
  },
  {
    id: '10',
    title: 'Professional Gym Equipment',
    description: 'Complete home gym setup including dumbbells, bench, and weights.',
    price: 35000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1576678927484-cc907957088c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBlcXVpcG1lbnQlMjBmaXRuZXNzfGVufDF8fHx8MTc4MDU3NTM5OXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800'
    ],
    category: 'sports',
    condition: 'used',
    location: 'Mazar-i-Sharif, Afghanistan',
    sellerId: '5',
    sellerName: 'Bilal Shah',
    sellerRating: 4.5,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal',
    createdAt: new Date('2026-05-30'),
    views: 145
  },
  {
    id: '11',
    title: 'Canon EOS R6 Camera',
    description: 'Professional mirrorless camera with 24-105mm lens. Barely used.',
    price: 175000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3ODA0NTc2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800',
      'https://images.unsplash.com/photo-1606986628889-59d1e3bda8a9?w=800',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800'
    ],
    category: 'electronics',
    condition: 'used',
    location: 'Kabul, Afghanistan',
    sellerId: '1',
    sellerName: 'Ahmad Karimi',
    sellerRating: 4.8,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
    createdAt: new Date('2026-05-29'),
    views: 312,
    isFeatured: true
  },
  {
    id: '12',
    title: 'Sony WH-1000XM5 Headphones',
    description: 'Premium noise-cancelling headphones. Brand new with warranty.',
    price: 28000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkcGhvbmVzJTIwYXVkaW8lMjBtdXNpY3xlbnwxfHx8fDE3ODA0MjQxNDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1528148343865-51218c4a13e6?w=800',
      'https://images.unsplash.com/photo-1545127398-14699f92334b?w=800'
    ],
    category: 'electronics',
    condition: 'new',
    location: 'Herat, Afghanistan',
    sellerId: '4',
    sellerName: 'Hassan Ali',
    sellerRating: 4.6,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan',
    createdAt: new Date('2026-06-03'),
    views: 98
  },
  {
    id: '13',
    title: 'Luxury Swiss Watch',
    description: 'Authentic Swiss-made automatic watch. Comes with original box and papers.',
    price: 125000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1670177257750-9b47927f68eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRjaCUyMHdyaXN0d2F0Y2glMjBsdXh1cnl8ZW58MXx8fHwxNzgwNTc2NTEwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
      'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800'
    ],
    category: 'fashion',
    condition: 'new',
    location: 'Kabul, Afghanistan',
    sellerId: '2',
    sellerName: 'Nasir Ahmadi',
    sellerRating: 4.9,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir',
    createdAt: new Date('2026-06-02'),
    views: 234,
    isFeatured: true
  },
  {
    id: '14',
    title: 'iPad Pro 12.9" 2024',
    description: 'Latest iPad Pro with M2 chip, 256GB storage. Perfect for professionals.',
    price: 72000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBkZXZpY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc4MDQ4NjQxN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800',
      'https://images.unsplash.com/photo-1585790050230-5dd28404f714?w=800'
    ],
    category: 'electronics',
    condition: 'new',
    location: 'Kabul, Afghanistan',
    sellerId: '1',
    sellerName: 'Ahmad Karimi',
    sellerRating: 4.8,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
    createdAt: new Date('2026-06-03'),
    views: 156
  },
  {
    id: '15',
    title: 'PlayStation 5 Console',
    description: 'Sony PS5 with 2 controllers and 3 games. Excellent condition.',
    price: 58000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb25zb2xlJTIwdmlkZW9nYW1lfGVufDF8fHx8MTc4MDU3NjUxMXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=800',
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800'
    ],
    category: 'electronics',
    condition: 'used',
    location: 'Mazar-i-Sharif, Afghanistan',
    sellerId: '5',
    sellerName: 'Bilal Shah',
    sellerRating: 4.5,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal',
    createdAt: new Date('2026-06-01'),
    views: 289
  },
  {
    id: '16',
    title: 'Mountain Bike - Trek',
    description: 'Professional mountain bike, 21-speed, aluminum frame. Well maintained.',
    price: 22500,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1452573992436-6d508f200b30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwYmlrZSUyMGN5Y2xpbmd8ZW58MXx8fHwxNzgwMzkyNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800',
      'https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=800'
    ],
    category: 'sports',
    condition: 'used',
    location: 'Kabul, Afghanistan',
    sellerId: '3',
    sellerName: 'Fatima Rezaei',
    sellerRating: 4.7,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    createdAt: new Date('2026-05-31'),
    views: 178
  },
  {
    id: '17',
    title: 'Executive Office Desk',
    description: 'Large wooden office desk with drawers. Perfect for home office.',
    price: 18500,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBkZXNrJTIwd29ya3NwYWNlfGVufDF8fHx8MTc4MDU3NjUxMnww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800'
    ],
    category: 'furniture',
    condition: 'used',
    location: 'Herat, Afghanistan',
    sellerId: '4',
    sellerName: 'Hassan Ali',
    sellerRating: 4.6,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan',
    createdAt: new Date('2026-05-27'),
    views: 134
  },
  {
    id: '18',
    title: 'Samsung Double Door Refrigerator',
    description: 'Large capacity refrigerator with inverter technology. Energy efficient.',
    price: 42000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1721613877687-c9099b698faa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwYXBwbGlhbmNlcyUyMHJlZnJpZ2VyYXRvcnxlbnwxfHx8fDE3ODA1NzY1MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800',
      'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=800'
    ],
    category: 'electronics',
    condition: 'new',
    location: 'Kandahar, Afghanistan',
    sellerId: '2',
    sellerName: 'Nasir Ahmadi',
    sellerRating: 4.9,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir',
    createdAt: new Date('2026-06-02'),
    views: 201
  },
  {
    id: '19',
    title: 'Wedding Photography Service',
    description: 'Professional wedding photography and videography services. Experienced team.',
    price: 25000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800',
      'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800'
    ],
    category: 'services',
    condition: 'new',
    location: 'Kabul, Afghanistan',
    sellerId: '5',
    sellerName: 'Bilal Shah',
    sellerRating: 4.5,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal',
    createdAt: new Date('2026-06-03'),
    views: 92
  },
  {
    id: '20',
    title: 'Dining Table Set',
    description: '6-seater wooden dining table with chairs. Modern design.',
    price: 32000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=800',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800'
    ],
    category: 'furniture',
    condition: 'new',
    location: 'Kabul, Afghanistan',
    sellerId: '3',
    sellerName: 'Fatima Rezaei',
    sellerRating: 4.7,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    createdAt: new Date('2026-05-26'),
    views: 167
  },
  {
    id: '21',
    title: 'Gold Necklace Set',
    description: 'Beautiful 22K gold necklace with matching earrings. Perfect for weddings.',
    price: 215000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwZ29sZCUyMG5lY2tsYWNlfGVufDF8fHx8MTc4MDU3Njg2OHww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
      'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800'
    ],
    category: 'fashion',
    condition: 'new',
    location: 'Herat, Afghanistan',
    sellerId: '2',
    sellerName: 'Nasir Ahmadi',
    sellerRating: 4.9,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir',
    createdAt: new Date('2026-06-03'),
    views: 245,
    isFeatured: true
  },
  {
    id: '22',
    title: 'Baby Stroller - Premium',
    description: 'Lightweight and foldable baby stroller. Suitable from birth to 3 years.',
    price: 16500,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1579958217571-e83388321db0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwc3Ryb2xsZXIlMjBpbmZhbnR8ZW58MXx8fHwxNzgwNTc2ODY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800'
    ],
    category: 'furniture',
    condition: 'used',
    location: 'Kabul, Afghanistan',
    sellerId: '3',
    sellerName: 'Fatima Rezaei',
    sellerRating: 4.7,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    createdAt: new Date('2026-06-02'),
    views: 112
  },
  {
    id: '23',
    title: 'Professional Tool Set',
    description: 'Complete toolbox with 150+ pieces. Perfect for home repairs and construction.',
    price: 14500,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/reserve/oIpwxeeSPy1cnwYpqJ1w_Dufer%20Collateral%20test.jpg?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b29scyUyMGhhcmR3YXJlJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc4MDU3Njg2OXww&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800'
    ],
    category: 'services',
    condition: 'new',
    location: 'Mazar-i-Sharif, Afghanistan',
    sellerId: '4',
    sellerName: 'Hassan Ali',
    sellerRating: 4.6,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan',
    createdAt: new Date('2026-06-01'),
    views: 89
  },
  {
    id: '24',
    title: 'Nike Air Max Sneakers',
    description: 'Brand new Nike Air Max shoes, size 42. Original with box.',
    price: 9500,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1605523741177-cd660595c2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9lcyUyMHNuZWFrZXJzJTIwZm9vdHdlYXJ8ZW58MXx8fHwxNzgwNTc2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800'
    ],
    category: 'fashion',
    condition: 'new',
    location: 'Kandahar, Afghanistan',
    sellerId: '5',
    sellerName: 'Bilal Shah',
    sellerRating: 4.5,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal',
    createdAt: new Date('2026-06-03'),
    views: 76
  },
  {
    id: '25',
    title: 'LG 2 Ton Air Conditioner',
    description: 'Split AC with inverter technology. Energy saving and super quiet.',
    price: 38000,
    currency: 'AFN',
    images: [
      'https://images.unsplash.com/photo-1718203862467-c33159fdc504?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25lciUyMGNvb2xpbmd8ZW58MXx8fHwxNzgwNTc2ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1631545804150-a4d0e4cb4a6e?w=800'
    ],
    category: 'electronics',
    condition: 'used',
    location: 'Herat, Afghanistan',
    sellerId: '2',
    sellerName: 'Nasir Ahmadi',
    sellerRating: 4.9,
    sellerAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir',
    createdAt: new Date('2026-05-29'),
    views: 198
  }
];

export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '2',
    senderName: 'Nasir Ahmadi',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir',
    recipientId: '1',
    productId: '1',
    productTitle: 'iPhone 15 Pro Max 256GB',
    content: 'سلام، این گوشی هنوز موجود است؟',
    timestamp: new Date('2026-06-03T14:30:00'),
    read: false
  },
  {
    id: '2',
    senderId: '3',
    senderName: 'Fatima Rezaei',
    senderAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima',
    recipientId: '1',
    productId: '6',
    productTitle: 'MacBook Air M2 2024',
    content: 'Can you provide more photos of the MacBook?',
    timestamp: new Date('2026-06-02T16:45:00'),
    read: true
  }
];

export const mockReviews: Review[] = [
  {
    id: '1',
    userId: '2',
    userName: 'Nasir Ahmadi',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir',
    targetId: '1',
    rating: 5,
    comment: 'فروشنده عالی! محصول دقیقاً همانطور بود که توضیح داده شد.',
    timestamp: new Date('2026-05-30')
  },
  {
    id: '2',
    userId: '4',
    userName: 'Hassan Ali',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan',
    targetId: '1',
    rating: 5,
    comment: 'Very professional and responsive. Highly recommended!',
    timestamp: new Date('2026-05-28')
  },
  {
    id: '3',
    userId: '5',
    userName: 'Bilal Shah',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal',
    targetId: '1',
    rating: 4,
    comment: 'Good seller, fast delivery.',
    timestamp: new Date('2026-05-25')
  }
];