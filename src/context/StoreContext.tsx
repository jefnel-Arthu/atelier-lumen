import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Product, 
  CartItem, 
  Order, 
  OrderStatus, 
  EmailNotification, 
  CustomerProfile, 
  ShippingAddress, 
  PaymentDetails,
  TrackingCheckpoint
} from '../types';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_ORDERS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_CUSTOMER 
} from '../data/mockData';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  notifications: EmailNotification[];
  customer: CustomerProfile;
  currentView: 'shop' | 'tracking' | 'customer' | 'admin';
  selectedProduct: Product | null;
  activeTrackingOrderId: string | null;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  isEmailDrawerOpen: boolean;
  previewEmail: EmailNotification | null;
  
  // Actions
  setCurrentView: (view: 'shop' | 'tracking' | 'customer' | 'admin') => void;
  setSelectedProduct: (product: Product | null) => void;
  setActiveTrackingOrderId: (orderId: string | null) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setIsEmailDrawerOpen: (open: boolean) => void;
  setPreviewEmail: (email: EmailNotification | null) => void;
  
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  
  cartSubtotal: number;
  cartCount: number;
  freeShippingThreshold: number;
  shippingFee: number;
  
  createOrder: (address: ShippingAddress, payment: PaymentDetails) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  advanceOrderCheckpoint: (orderId: string) => void;
  
  // Stock management
  updateProductStock: (productId: string, newStock: number) => void;
  restockProduct: (productId: string, amount: number) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProductDetails: (product: Product) => void;
  
  // Customer & Notifications
  updateCustomerProfile: (profile: Partial<CustomerProfile>) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  unreadNotificationsCount: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PRODUCTS: 'electromarket_products_v3',
  ORDERS: 'electromarket_orders_v1',
  NOTIFICATIONS: 'electromarket_notifications_v1',
  CUSTOMER: 'electromarket_customer_v1',
  CART: 'electromarket_cart_v1'
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state from localStorage or fallback
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [notifications, setNotifications] = useState<EmailNotification[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
      return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
    } catch {
      return INITIAL_NOTIFICATIONS;
    }
  });

  const [customer, setCustomer] = useState<CustomerProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CUSTOMER);
      return saved ? JSON.parse(saved) : INITIAL_CUSTOMER;
    } catch {
      return INITIAL_CUSTOMER;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI state
  const [currentView, setCurrentView] = useState<'shop' | 'tracking' | 'customer' | 'admin'>('shop');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string | null>('CMD-2026-8941');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isEmailDrawerOpen, setIsEmailDrawerOpen] = useState(false);
  const [previewEmail, setPreviewEmail] = useState<EmailNotification | null>(null);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CUSTOMER, JSON.stringify(customer));
  }, [customer]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  // Cart calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const freeShippingThreshold = 400;
  const shippingFee = cartSubtotal >= freeShippingThreshold || cartSubtotal === 0 ? 0 : 9.99;

  const addToCart = (product: Product, quantity = 1) => {
    if (product.stock <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        const newQty = Math.min(existing.quantity + quantity, product.stock);
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: newQty } : item);
      }
      return [...prev, { product, quantity: Math.min(quantity, product.stock) }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    const targetProduct = products.find(p => p.id === productId);
    const maxStock = targetProduct ? targetProduct.stock : 99;
    const clampedQty = Math.min(quantity, maxStock);
    setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantity: clampedQty } : item));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Automated Email Dispatcher helper
  const sendAutomatedEmail = (emailData: Omit<EmailNotification, 'id' | 'timestamp' | 'isRead'>) => {
    const now = new Date();
    const formattedTime = now.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const newNotification: EmailNotification = {
      ...emailData,
      id: `email-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: formattedTime,
      isRead: false
    };

    setNotifications(prev => [newNotification, ...prev]);
    return newNotification;
  };

  // Stock update helper
  const updateProductStock = (productId: string, newStock: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const updated = { ...p, stock: Math.max(0, newStock) };
        if (updated.stock <= 4 && updated.stock > 0) {
          // Trigger automated admin alert
          sendAutomatedEmail({
            toEmail: 'gestion@electromarket.fr',
            toName: 'Gestionnaire Magasin',
            type: 'low_stock_alert',
            subject: `⚠️ Alerte stock : ${updated.name} (${updated.stock} restants)`,
            previewText: `Le produit SKU ${updated.sku} est sous le seuil d'alerte (${updated.stock} unités).`,
            htmlContent: `
              <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; border: 1px solid #fee2e2; border-radius: 8px; overflow: hidden;">
                <div style="background: #991b1b; color: #fff; padding: 20px 28px;">
                  <h2 style="margin: 0; font-size: 18px;">Alerte stock critique</h2>
                  <p style="margin: 4px 0 0; font-size: 13px; color: #fecaca;">Surveillance automatique des stocks</p>
                </div>
                <div style="padding: 24px 28px;">
                  <p style="font-size: 14px; color: #374151; line-height: 1.6;">
                    Le stock pour <strong>${updated.name}</strong> (SKU: ${updated.sku}) est de <strong>${updated.stock} unité(s)</strong>.
                  </p>
                </div>
              </div>
            `
          });
        }
        return updated;
      }
      return p;
    }));
  };

  const restockProduct = (productId: string, amount: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return { ...p, stock: p.stock + amount };
      }
      return p;
    }));
  };

  const addProduct = (newProdData: Omit<Product, 'id'>) => {
    const id = `prod-custom-${Date.now()}`;
    const newProduct: Product = { ...newProdData, id };
    setProducts(prev => [newProduct, ...prev]);
  };

  const updateProductDetails = (updatedProd: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProd.id ? updatedProd : p));
  };

  // Create Order from Checkout
  const createOrder = (shippingAddress: ShippingAddress, paymentDetails: PaymentDetails): Order => {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `CMD-2026-${randomSuffix}`;
    const trackingNumber = `CHR-${Math.floor(100000000 + Math.random() * 900000000)}FR`;
    const now = new Date();
    const formattedNow = now.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    const subtotal = cartSubtotal;
    const finalShippingFee = subtotal >= freeShippingThreshold ? 0 : 9.99;
    const tax = Math.round(subtotal * 0.2);
    const total = Math.round((subtotal + finalShippingFee) * 100) / 100;

    const initialCheckpoints: TrackingCheckpoint[] = [
      {
        id: 'cp-1',
        title: 'Commande confirmée & paiement validé',
        location: 'Paiement sécurisé ÉlectroMarket',
        timestamp: formattedNow,
        description: `Paiement ${paymentDetails.cardBrand.toUpperCase()} validé avec succès. Référence : ${paymentDetails.authCode}`,
        completed: true,
        current: false
      },
      {
        id: 'cp-2',
        title: 'Préparation en entrepôt',
        location: 'Entrepôt ÉlectroMarket - Île-de-France',
        timestamp: 'En cours',
        description: 'Vos articles sont en cours de préparation et d’emballage.',
        completed: false,
        current: true
      },
      {
        id: 'cp-3',
        title: 'Pris en charge par le transporteur',
        location: 'Hub Chronopost Roissy',
        timestamp: 'Prévu sous 24h',
        description: 'Le colis sera remis au transporteur pour l’acheminement.',
        completed: false,
        current: false
      },
      {
        id: 'cp-4',
        title: 'En cours de livraison',
        location: `${shippingAddress.city} (${shippingAddress.postalCode})`,
        timestamp: 'En attente',
        description: 'Le livreur prendra en charge votre colis pour la livraison finale.',
        completed: false,
        current: false
      },
      {
        id: 'cp-5',
        title: 'Colis livré',
        location: `${shippingAddress.street}, ${shippingAddress.postalCode} ${shippingAddress.city}`,
        timestamp: 'En attente',
        description: 'Remise du colis selon le mode de livraison choisi.',
        completed: false,
        current: false
      }
    ];

    const newOrder: Order = {
      id: orderId,
      createdAt: now.toISOString(),
      items: [...cart],
      subtotal,
      shippingFee: finalShippingFee,
      tax,
      total,
      status: 'payee',
      shippingAddress,
      paymentDetails,
      carrier: {
        name: 'Chronopost Express 24h',
        trackingNumber,
        estimatedDelivery: 'Demain avant 13h00',
        courierName: 'Chauffeur Chronopost attitré'
      },
      checkpoints: initialCheckpoints
    };

    // 1. Decrement Stock for all purchased items
    cart.forEach(item => {
      const currentProd = products.find(p => p.id === item.product.id);
      if (currentProd) {
        const remaining = Math.max(0, currentProd.stock - item.quantity);
        updateProductStock(currentProd.id, remaining);
      }
    });

    // 2. Add to orders
    setOrders(prev => [newOrder, ...prev]);

    // 3. Dispatch automated confirmation email
    sendAutomatedEmail({
      orderId,
      toEmail: shippingAddress.email,
      toName: shippingAddress.fullName,
      type: 'order_confirmed',
      subject: `Confirmation de votre commande ${orderId} · ÉlectroMarket`,
      previewText: `Paiement validé (${total.toLocaleString('fr-FR')} €). Votre commande est en cours de préparation.`,
      htmlContent: `
        <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden;">
          <div style="background: #d71920; color: #ffffff; padding: 28px 32px;">
            <h1 style="font-size: 22px; font-weight: 800; margin: 0;">ÉlectroMarket</h1>
            <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.95;">Confirmation de commande</p>
          </div>
          <div style="padding: 28px;">
            <h2 style="font-size: 18px; margin-top: 0;">Merci pour votre commande, ${shippingAddress.fullName}</h2>
            <p style="font-size: 14px; line-height: 1.6; color: #374151;">
              Votre paiement de <strong>${total.toLocaleString('fr-FR')} €</strong> (${paymentDetails.cardBrand.toUpperCase()} ${paymentDetails.cardNumberMasked.slice(-4)}) a été validé.
            </p>
            <div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 16px; margin: 20px 0; font-size: 14px;">
              <div><strong>Commande :</strong> ${orderId}</div>
              <div><strong>Livraison :</strong> ${shippingAddress.street}, ${shippingAddress.postalCode} ${shippingAddress.city}</div>
              <div><strong>Transporteur :</strong> Chronopost (Suivi : ${trackingNumber})</div>
            </div>
            <h3 style="font-size: 15px; margin: 16px 0 10px;">Articles</h3>
            <div style="margin-bottom: 20px;">
              ${cart.map(item => `
                <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f3f4f6; font-size: 14px;">
                  <span>${item.quantity}× ${item.product.name}</span>
                  <span style="font-weight: 600;">${(item.product.price * item.quantity).toLocaleString('fr-FR')} €</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `
    });

    // 4. Clear cart & open tracking
    clearCart();
    setIsCheckoutOpen(false);
    setActiveTrackingOrderId(orderId);
    setCurrentView('tracking');

    return newOrder;
  };

  // Update order status & automatically dispatch matching email
  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id !== orderId) return order;

      const now = new Date();
      const timeStr = now.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      });

      // Update checkpoints based on status
      const updatedCheckpoints = order.checkpoints.map((cp, idx) => {
        let completed = false;
        let current = false;

        if (newStatus === 'payee') {
          completed = idx === 0;
          current = idx === 1;
        } else if (newStatus === 'preparation') {
          completed = idx <= 1;
          current = idx === 2;
        } else if (newStatus === 'expediee') {
          completed = idx <= 2;
          current = idx === 3;
        } else if (newStatus === 'livraison') {
          completed = idx <= 3;
          current = idx === 4;
        } else if (newStatus === 'livree') {
          completed = true;
          current = false;
        }

        return {
          ...cp,
          completed,
          current,
          timestamp: completed && cp.timestamp.includes('attente') ? timeStr : cp.timestamp
        };
      });

      const updatedOrder: Order = {
        ...order,
        status: newStatus,
        checkpoints: updatedCheckpoints
      };

      // Dispatch automated email notification depending on new status
      if (newStatus === 'preparation') {
        sendAutomatedEmail({
          orderId,
          toEmail: order.shippingAddress.email,
          toName: order.shippingAddress.fullName,
          type: 'order_processing',
          subject: `Commande #${orderId} en cours de préparation`,
          previewText: `Nous préparons votre commande dans notre entrepôt.`,
          htmlContent: `
            <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 24px;">
              <h2 style="color: #111827; margin-top: 0;">Préparation en cours</h2>
              <p style="color: #374151; line-height: 1.6;">
                Bonjour ${order.shippingAddress.fullName}, votre commande <strong>#${orderId}</strong> est en cours de préparation dans notre entrepôt.
              </p>
            </div>
          `
        });
      } else if (newStatus === 'expediee') {
        sendAutomatedEmail({
          orderId,
          toEmail: order.shippingAddress.email,
          toName: order.shippingAddress.fullName,
          type: 'order_shipped',
          subject: `Commande #${orderId} expédiée`,
          previewText: `Numéro de suivi : ${order.carrier.trackingNumber}.`,
          htmlContent: `
            <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 24px;">
              <h2 style="color: #111827; margin-top: 0;">Colis expédié</h2>
              <p style="color: #374151; line-height: 1.6;">
                Votre commande <strong>#${orderId}</strong> a été remise à <strong>${order.carrier.name}</strong>. Suivi : <strong>${order.carrier.trackingNumber}</strong>.
              </p>
            </div>
          `
        });
      } else if (newStatus === 'livraison') {
        sendAutomatedEmail({
          orderId,
          toEmail: order.shippingAddress.email,
          toName: order.shippingAddress.fullName,
          type: 'order_out_for_delivery',
          subject: `Votre commande #${orderId} est en cours de livraison`,
          previewText: `Le livreur est en tournée dans votre secteur.`,
          htmlContent: `
            <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 24px;">
              <h2 style="color: #111827; margin-top: 0;">En cours de livraison</h2>
              <p style="color: #374151; line-height: 1.6;">
                Votre commande <strong>#${orderId}</strong> est en cours de livraison à l'adresse <strong>${order.shippingAddress.street}, ${order.shippingAddress.city}</strong>.
              </p>
            </div>
          `
        });
      } else if (newStatus === 'livree') {
        sendAutomatedEmail({
          orderId,
          toEmail: order.shippingAddress.email,
          toName: order.shippingAddress.fullName,
          type: 'order_delivered',
          subject: `Commande #${orderId} livrée`,
          previewText: `Votre commande a bien été livrée. Merci pour votre achat.`,
          htmlContent: `
            <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 24px;">
              <h2 style="color: #111827; margin-top: 0;">Commande livrée</h2>
              <p style="color: #374151; line-height: 1.6;">
                Nous vous confirmons la livraison de votre commande <strong>#${orderId}</strong>. Merci pour votre confiance.
              </p>
            </div>
          `
        });
      }

      return updatedOrder;
    }));
  };

  // Advance to next step (for live interactive tracking demonstration)
  const advanceOrderCheckpoint = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const currentStatus = order.status;
    const statusOrder: OrderStatus[] = ['payee', 'preparation', 'expediee', 'livraison', 'livree'];
    const currentIndex = statusOrder.indexOf(currentStatus);

    if (currentIndex >= 0 && currentIndex < statusOrder.length - 1) {
      const nextStatus = statusOrder[currentIndex + 1];
      updateOrderStatus(orderId, nextStatus);
    }
  };

  const updateCustomerProfile = (updates: Partial<CustomerProfile>) => {
    setCustomer(prev => ({ ...prev, ...updates }));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        orders,
        notifications,
        customer,
        currentView,
        selectedProduct,
        activeTrackingOrderId,
        isCartOpen,
        isCheckoutOpen,
        isEmailDrawerOpen,
        previewEmail,
        setCurrentView,
        setSelectedProduct,
        setActiveTrackingOrderId,
        setIsCartOpen,
        setIsCheckoutOpen,
        setIsEmailDrawerOpen,
        setPreviewEmail,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        cartCount,
        freeShippingThreshold,
        shippingFee,
        createOrder,
        updateOrderStatus,
        advanceOrderCheckpoint,
        updateProductStock,
        restockProduct,
        addProduct,
        updateProductDetails,
        updateCustomerProfile,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        unreadNotificationsCount
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
