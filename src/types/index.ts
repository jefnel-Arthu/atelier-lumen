export type OrderStatus = 
  | 'payee'          // Commande confirmée & paiement validé
  | 'preparation'    // En préparation en entrepôt
  | 'expediee'       // Prise en charge par le transporteur
  | 'livraison'      // En cours de livraison
  | 'livree'         // Livrée
  | 'annulee';       // Annulée

export type ProductCategory =
  | 'gros-electromenager'
  | 'petit-electromenager'
  | 'tv-son'
  | 'informatique'
  | 'smartphone'
  | 'cuisine-maison'
  | 'noel-fetes'
  | 'idees-cadeaux';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  image: string;
  stock: number;
  sku: string;
  description: string;
  features: string[];
  dimensions?: string;
  materials?: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface PaymentDetails {
  cardHolder: string;
  cardNumberMasked: string;
  cardBrand: 'visa' | 'mastercard' | 'cb' | 'amex';
  expiryDate: string;
  authCode: string;
  timestamp: string;
}

export interface TrackingCheckpoint {
  id: string;
  title: string;
  location: string;
  timestamp: string;
  description: string;
  completed: boolean;
  current: boolean;
}

export interface Order {
  id: string; // e.g. CMD-2026-4891
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
  paymentDetails: PaymentDetails;
  carrier: {
    name: string; // e.g. "Chronopost Express"
    trackingNumber: string; // e.g. "CHR-8492019FR"
    estimatedDelivery: string;
    courierName?: string;
    courierPhone?: string;
  };
  checkpoints: TrackingCheckpoint[];
  notes?: string;
}

export interface EmailNotification {
  id: string;
  orderId?: string;
  toEmail: string;
  toName: string;
  type: 'order_confirmed' | 'order_processing' | 'order_shipped' | 'order_out_for_delivery' | 'order_delivered' | 'low_stock_alert';
  subject: string;
  timestamp: string;
  previewText: string;
  htmlContent: string;
  isRead: boolean;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  memberSince: string;
  tier: string;
  savedAddresses: Array<ShippingAddress & { id: string; label: string; isDefault: boolean }>;
  savedCards: Array<{
    id: string;
    cardHolder: string;
    last4: string;
    brand: 'visa' | 'mastercard' | 'cb';
    expiry: string;
    isDefault: boolean;
  }>;
}
