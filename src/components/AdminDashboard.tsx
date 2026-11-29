import React, { useState } from 'react';
import { 
  BarChart3, 
  Package, 
  Boxes, 
  Mail, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Plus, 
  Edit3, 
  Eye, 
  Clock, 
  Search, 
  Filter, 
  ArrowUpRight,
  RefreshCw,
  Truck
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus, Product } from '../types';

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    orders, 
    notifications, 
    updateOrderStatus, 
    updateProductStock, 
    restockProduct,
    addProduct,
    setPreviewEmail,
    setIsEmailDrawerOpen,
    setActiveTrackingOrderId,
    setCurrentView
  } = useStore();

  const [activeTab, setActiveTab] = useState<'kpi' | 'stock' | 'orders' | 'emails'>('kpi');
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [stockSearch, setStockSearch] = useState('');
  
  // New Product Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProd, setNewProd] = useState<Omit<Product, 'id'>>({
    name: '',
    subtitle: '',
    category: 'cuisine-maison',
    price: 150,
    stock: 10,
    sku: `EM-NEW-${Math.floor(100 + Math.random() * 900)}`,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=1200&q=80',
    description: 'Nouveau produit ajouté au catalogue ÉlectroMarket.',
    features: ['Garantie constructeur incluse', 'Livraison rapide disponible'],
    rating: 4.5,
    reviewsCount: 0
  });

  // Calculate Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const averageOrderValue = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  const lowStockProducts = products.filter(p => p.stock <= 4);

  const filteredOrders = orderFilter === 'all' 
    ? orders 
    : orders.filter(o => o.status === orderFilter);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(stockSearch.toLowerCase()) || 
    p.sku.toLowerCase().includes(stockSearch.toLowerCase())
  );

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) return;
    addProduct(newProd);
    setIsAddModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Admin Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-800 font-semibold mb-1">
            <Boxes className="w-3.5 h-3.5" />
            <span>Console de Gestion E-Commerce</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Interface d'Administration & Stocks
          </h1>
          <p className="text-xs sm:text-sm text-stone-500">
            Contrôle simplifié des stocks, pilotage des commandes et audit des notifications e-mail automatisées.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-stone-900 hover:bg-stone-850 text-white rounded-lg text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Nouvelle Référence Produit
          </button>
        </div>
      </div>

      {/* 4 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* KPI 1 */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-stone-500">Chiffre d'Affaires</span>
            <div className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="font-mono text-2xl font-bold text-stone-900 tabular-nums">
            {totalRevenue.toLocaleString('fr-FR')} €
          </div>
          <p className="text-[11px] text-stone-400 mt-1">Total encaissé par CB sécurisée</p>
        </div>

        {/* KPI 2 */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-stone-500">Commandes Traitées</span>
            <div className="p-1.5 bg-blue-50 text-blue-700 rounded-lg">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="font-mono text-2xl font-bold text-stone-900 tabular-nums">
            {totalOrdersCount}
          </div>
          <p className="text-[11px] text-stone-400 mt-1">Taux de validation 100% 3DS</p>
        </div>

        {/* KPI 3 */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-stone-500">Panier Moyen</span>
            <div className="p-1.5 bg-amber-50 text-amber-700 rounded-lg">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="font-mono text-2xl font-bold text-stone-900 tabular-nums">
            {averageOrderValue.toLocaleString('fr-FR')} €
          </div>
          <p className="text-[11px] text-stone-400 mt-1">Segment design & luxe</p>
        </div>

        {/* KPI 4 */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-medium text-stone-500">Alertes Stock Critique</span>
            <div className={`p-1.5 rounded-lg ${lowStockProducts.length > 0 ? 'bg-red-50 text-red-700' : 'bg-stone-50 text-stone-600'}`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className={`font-mono text-2xl font-bold tabular-nums ${lowStockProducts.length > 0 ? 'text-red-700' : 'text-stone-900'}`}>
            {lowStockProducts.length}
          </div>
          <p className="text-[11px] text-stone-400 mt-1">
            {lowStockProducts.length > 0 ? 'Réapprovisionnement suggéré' : 'Inventaires optimaux'}
          </p>
        </div>
      </div>

      {/* Subnav Tabs */}
      <div className="flex border-b border-stone-200 mb-6 space-x-6 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('stock')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
            activeTab === 'stock'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Boxes className="w-4 h-4" />
          Gestion Simplifiée des Stocks ({products.length})
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
            activeTab === 'orders'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Package className="w-4 h-4" />
          Gestion des Commandes ({orders.length})
        </button>

        <button
          onClick={() => setActiveTab('emails')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
            activeTab === 'emails'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Mail className="w-4 h-4" />
          Journal des E-mails Automatisés ({notifications.length})
        </button>
      </div>

      {/* TAB 1: GESTION SIMPLIFIEE DES STOCKS */}
      {(activeTab === 'stock' || activeTab === 'kpi') && (
        <div className="space-y-6 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-50 p-4 rounded-xl border border-stone-200">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-700">
                Inventaire en temps réel
              </span>
              <span className="text-xs text-stone-500">
                (Mise à jour automatique à chaque paiement CB)
              </span>
            </div>

            <div className="relative max-w-xs w-full">
              <input
                type="text"
                placeholder="Filtrer par nom ou SKU..."
                value={stockSearch}
                onChange={(e) => setStockSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900"
              />
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2" />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 uppercase tracking-wider">
                    <th className="py-3 px-4 font-semibold">Produit</th>
                    <th className="py-3 px-4 font-semibold">SKU</th>
                    <th className="py-3 px-4 font-semibold">Catégorie</th>
                    <th className="py-3 px-4 font-semibold">Prix Unitaire</th>
                    <th className="py-3 px-4 font-semibold">Niveau de Stock</th>
                    <th className="py-3 px-4 font-semibold">Statut</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions Réappro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredProducts.map((p) => {
                    const isCrit = p.stock <= 4 && p.stock > 0;
                    const isOut = p.stock <= 0;

                    return (
                      <tr key={p.id} className="hover:bg-stone-50/60 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={p.image} 
                              alt={p.name} 
                              className="w-10 h-10 rounded-md object-cover bg-stone-100 border border-stone-200 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <span className="font-medium text-stone-900 block">{p.name}</span>
                              <span className="text-[11px] text-stone-400 line-clamp-1">{p.subtitle}</span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 font-mono text-stone-600 font-medium">
                          {p.sku}
                        </td>

                        <td className="py-3.5 px-4 uppercase text-[11px] text-stone-500">
                          {p.category}
                        </td>

                        <td className="py-3.5 px-4 font-mono font-semibold text-stone-900 tabular-nums">
                          {p.price.toLocaleString('fr-FR')} €
                        </td>

                        <td className="py-3.5 px-4 font-mono tabular-nums">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateProductStock(p.id, Math.max(0, p.stock - 1))}
                              className="w-6 h-6 rounded bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold flex items-center justify-center cursor-pointer"
                              title="Diminuer stock"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-bold text-sm text-stone-900">
                              {p.stock}
                            </span>
                            <button
                              onClick={() => updateProductStock(p.id, p.stock + 1)}
                              className="w-6 h-6 rounded bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold flex items-center justify-center cursor-pointer"
                              title="Augmenter stock"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          {isOut ? (
                            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-red-50 text-red-700 border border-red-200">
                              Rupture
                            </span>
                          ) : isCrit ? (
                            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200">
                              Critique (&le;4)
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Optimal
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => restockProduct(p.id, 10)}
                            className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded font-medium text-[11px] transition-colors cursor-pointer inline-flex items-center gap-1"
                          >
                            <RefreshCw className="w-3 h-3 text-stone-500" />
                            +10 Ex.
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GESTION DES COMMANDES */}
      {(activeTab === 'orders' || activeTab === 'kpi') && (
        <div className="space-y-6 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-stone-50 p-4 rounded-xl border border-stone-200">
            <div>
              <h3 className="font-serif text-base font-medium text-stone-900">
                Commandes clients & Avancement Logistique
              </h3>
              <p className="text-xs text-stone-500">
                Toute modification de statut déclenche instantanément l'e-mail correspondant et met à jour le suivi en direct.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
              {['all', 'payee', 'preparation', 'expediee', 'livraison', 'livree'].map((statusKey) => (
                <button
                  key={statusKey}
                  onClick={() => setOrderFilter(statusKey)}
                  className={`px-3 py-1 rounded-md capitalize transition-colors cursor-pointer ${
                    orderFilter === statusKey
                      ? 'bg-stone-900 text-white font-medium'
                      : 'bg-white text-stone-600 hover:bg-stone-200/60 border border-stone-200'
                  }`}
                >
                  {statusKey === 'all' ? 'Toutes' : statusKey}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div 
                key={order.id} 
                className="bg-white rounded-xl border border-stone-200 p-5 shadow-sm hover:border-stone-300 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-3 border-b border-stone-100">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-base font-bold text-stone-900">{order.id}</span>
                    <span className="text-xs text-stone-400">
                      Client : <strong>{order.shippingAddress.fullName}</strong> ({order.shippingAddress.email})
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-base font-bold text-stone-900">
                      {order.total.toLocaleString('fr-FR')} €
                    </span>

                    <button
                      onClick={() => {
                        setActiveTrackingOrderId(order.id);
                        setCurrentView('tracking');
                      }}
                      className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs rounded font-medium flex items-center gap-1 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Voir Suivi GPS
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="text-stone-500">
                    <span>Adresse : </span>
                    <span className="text-stone-800">{order.shippingAddress.street}, {order.shippingAddress.postalCode} {order.shippingAddress.city}</span>
                    <span className="mx-2">·</span>
                    <span>Suivi : </span>
                    <strong className="text-stone-900 font-mono">{order.carrier.trackingNumber}</strong>
                  </div>

                  {/* 1-click status stepper selector */}
                  <div className="flex items-center gap-2">
                    <span className="text-stone-500 font-medium">Changer Statut :</span>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                      className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg text-xs font-medium text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900 cursor-pointer"
                    >
                      <option value="payee">1. Paiement Validé CB</option>
                      <option value="preparation">2. En Préparation Atelier</option>
                      <option value="expediee">3. Expédiée Transporteur</option>
                      <option value="livraison">4. En Cours de Livraison</option>
                      <option value="livree">5. Livrée en Main Propre</option>
                      <option value="annulee">Annulée / Remboursée</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: NOTIFICATIONS E-MAIL AUTOMATISEES */}
      {(activeTab === 'emails' || activeTab === 'kpi') && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-stone-50 p-4 rounded-xl border border-stone-200">
            <div>
              <h3 className="font-serif text-base font-medium text-stone-900">
                Audit des Notifications E-mail Automatisées
              </h3>
              <p className="text-xs text-stone-500">
                Chaque envoi est historisé avec destinataire, objet et template transactionnel HTML vérifié.
              </p>
            </div>

            <button
              onClick={() => setIsEmailDrawerOpen(true)}
              className="px-3 py-1.5 bg-stone-900 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              Ouvrir la boîte e-mails
            </button>
          </div>

          <div className="bg-white rounded-xl border border-stone-200 divide-y divide-stone-100 shadow-sm overflow-hidden">
            {notifications.map((notif) => (
              <div 
                key={notif.id}
                className="p-4 hover:bg-stone-50 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                onClick={() => setPreviewEmail(notif)}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    notif.type === 'low_stock_alert' 
                      ? 'bg-red-50 text-red-600' 
                      : notif.type === 'order_delivered' 
                      ? 'bg-emerald-50 text-emerald-600' 
                      : 'bg-amber-50 text-amber-700'
                  }`}>
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-stone-900">{notif.subject}</span>
                      <span className="text-[10px] text-stone-400 font-mono">({notif.timestamp})</span>
                    </div>
                    <p className="text-xs text-stone-500 line-clamp-1">
                      Destinataire : <strong className="text-stone-700">{notif.toEmail}</strong> ({notif.toName}) · {notif.previewText}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="px-3 py-1 text-xs text-stone-600 hover:text-stone-900 border border-stone-200 rounded-lg shrink-0 hover:bg-stone-100"
                >
                  Aperçu HTML →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Ajouter un nouveau produit */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-stone-200">
            <h3 className="font-serif text-lg font-medium text-stone-900 mb-1">
              Créer une nouvelle référence au catalogue
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              L'article sera immédiatement disponible à la vente et intégré au suivi des stocks.
            </p>

            <form onSubmit={handleCreateProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-600 mb-1 font-medium">Nom de la pièce *</label>
                <input
                  type="text"
                  required
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                  placeholder="Ex: Carafe en Cristal Soufflé & Bouchon Chêne"
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-medium">Sous-titre / Description courte *</label>
                <input
                  type="text"
                  required
                  value={newProd.subtitle}
                  onChange={(e) => setNewProd({ ...newProd, subtitle: e.target.value })}
                  placeholder="Ex: Cristal taillé à la main en Bohême"
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Prix (€) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Stock initial *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={newProd.stock}
                    onChange={(e) => setNewProd({ ...newProd, stock: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Catégorie</label>
                  <select
                    value={newProd.category}
                    onChange={(e: any) => setNewProd({ ...newProd, category: e.target.value })}
                    className="w-full px-2 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900"
                  >
                    <option value="gros-electromenager">Gros électroménager</option>
                    <option value="petit-electromenager">Petit électroménager</option>
                    <option value="tv-son">TV & Son</option>
                    <option value="informatique">Informatique</option>
                    <option value="smartphone">Smartphones</option>
                    <option value="cuisine-maison">Cuisine & Maison</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-stone-300 text-stone-700 rounded-lg hover:bg-stone-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-stone-900 hover:bg-stone-850 text-white rounded-lg font-medium shadow-sm"
                >
                  Ajouter au catalogue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
