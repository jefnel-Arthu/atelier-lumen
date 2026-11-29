import React, { useState } from 'react';
import { 
  User, 
  Package, 
  MapPin, 
  CreditCard, 
  FileText, 
  ExternalLink, 
  Plus, 
  Check, 
  Trash2, 
  ShieldCheck, 
  Mail, 
  Phone,
  Sparkles
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';

export const CustomerPortal: React.FC = () => {
  const { 
    customer, 
    orders, 
    setActiveTrackingOrderId, 
    setCurrentView,
    updateCustomerProfile 
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'cards'>('orders');
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);

  // Filter orders matching customer
  const customerOrders = orders;

  const handleTrackOrder = (orderId: string) => {
    setActiveTrackingOrderId(orderId);
    setCurrentView('tracking');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Customer Header Banner */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-stone-100 rounded-2xl p-6 sm:p-8 border border-stone-800 shadow-xl mb-8 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center font-serif text-2xl font-bold shadow-lg shrink-0">
              {customer.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="font-serif text-xl sm:text-2xl font-medium text-white">
                  {customer.name}
                </h1>
                <span className="bg-amber-400/20 text-amber-200 border border-amber-400/30 text-[11px] px-2.5 py-0.5 rounded-full font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  {customer.tier}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-400">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-stone-500" />
                  {customer.email}
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-stone-500" />
                  {customer.phone}
                </span>
                <span aria-hidden="true">·</span>
                <span>Membre depuis {customer.memberSince}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 border-t md:border-t-0 md:border-l border-stone-800 pt-4 md:pt-0 md:pl-6 text-xs text-stone-300">
            <div>
              <span className="text-stone-400 block mb-0.5">Commandes</span>
              <span className="text-xl font-bold font-mono text-white tabular-nums">{customerOrders.length}</span>
            </div>
            <div>
              <span className="text-stone-400 block mb-0.5">Avantages Club</span>
              <span className="text-sm font-semibold text-amber-300 block">Livraison 24h & Retours</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-stone-200 mb-8 space-x-6">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 cursor-pointer ${
            activeTab === 'orders'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <Package className="w-4 h-4" />
          Historique des Commandes ({customerOrders.length})
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 cursor-pointer ${
            activeTab === 'addresses'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <MapPin className="w-4 h-4" />
          Adresses Enregistrées ({customer.savedAddresses.length})
        </button>

        <button
          onClick={() => setActiveTab('cards')}
          className={`pb-3 text-sm font-medium transition-colors border-b-2 flex items-center gap-2 cursor-pointer ${
            activeTab === 'cards'
              ? 'border-stone-900 text-stone-900'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          Cartes Bancaires Sécurisées ({customer.savedCards.length})
        </button>
      </div>

      {/* Tab 1: Orders History */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {customerOrders.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-stone-200 p-6">
              <Package className="w-10 h-10 text-stone-400 mx-auto mb-3" />
              <p className="text-sm text-stone-600">Vous n'avez pas encore passé de commande.</p>
            </div>
          ) : (
            customerOrders.map((order) => {
              const statusMap: Record<string, { label: string; color: string }> = {
                payee: { label: 'Paiement Validé', color: 'bg-blue-50 text-blue-700 border-blue-200' },
                preparation: { label: 'En Préparation', color: 'bg-amber-50 text-amber-800 border-amber-200' },
                expediee: { label: 'Expédiée', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
                livraison: { label: 'En Cours de Livraison', color: 'bg-purple-50 text-purple-700 border-purple-200' },
                livree: { label: 'Livrée avec Succès', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                annulee: { label: 'Annulée', color: 'bg-red-50 text-red-700 border-red-200' }
              };

              const currentStatus = statusMap[order.status] || { label: order.status, color: 'bg-stone-100 text-stone-700' };

              return (
                <div 
                  key={order.id} 
                  className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm hover:border-stone-300 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-stone-100">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-mono text-base font-bold text-stone-900">{order.id}</span>
                        <span className={`px-2.5 py-0.5 rounded text-xs font-medium border ${currentStatus.color}`}>
                          {currentStatus.label}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500">
                        Date d'achat : {new Date(order.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setSelectedInvoiceOrder(order)}
                        className="px-3 py-1.5 border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Facture & Reçu CB
                      </button>

                      <button
                        onClick={() => handleTrackOrder(order.id)}
                        className="px-4 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                      >
                        Suivre en Direct →
                      </button>
                    </div>
                  </div>

                  {/* Items row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    <div className="space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <img 
                            src={item.product.image} 
                            alt={item.product.name}
                            className="w-12 h-12 object-cover rounded-lg border border-stone-200 bg-stone-100 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="text-xs font-medium text-stone-900 block">{item.product.name}</span>
                            <span className="text-[11px] text-stone-400">
                              Quantité : {item.quantity} · {(item.product.price * item.quantity).toLocaleString('fr-FR')} €
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="md:text-right pt-3 md:pt-0 border-t md:border-t-0 border-stone-100 text-xs text-stone-600">
                      <div className="mb-1">
                        <span>Paiement par : </span>
                        <strong className="text-stone-900 uppercase font-mono">
                          {order.paymentDetails.cardBrand} {order.paymentDetails.cardNumberMasked}
                        </strong>
                      </div>
                      <div className="mb-1">
                        <span>Expédition : </span>
                        <span className="text-stone-900">{order.carrier.name} ({order.carrier.trackingNumber})</span>
                      </div>
                      <div className="mt-2 text-stone-900 font-mono text-base font-bold">
                        Total réglé : {order.total.toLocaleString('fr-FR')} €
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 2: Addresses */}
      {activeTab === 'addresses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customer.savedAddresses.map((addr) => (
            <div key={addr.id} className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm relative">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-base font-medium text-stone-900">{addr.label}</h3>
                  {addr.isDefault && (
                    <span className="bg-stone-100 text-stone-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                      Défaut
                    </span>
                  )}
                </div>
                <MapPin className="w-4 h-4 text-stone-400" />
              </div>

              <div className="text-xs text-stone-600 space-y-1 mb-4">
                <p className="font-medium text-stone-900">{addr.fullName}</p>
                <p>{addr.street}</p>
                <p>{addr.postalCode} {addr.city}</p>
                <p>{addr.country}</p>
                <p className="text-stone-400 pt-1">Tél : {addr.phone}</p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex justify-between items-center text-xs">
                <span className="text-emerald-700 flex items-center gap-1 font-medium">
                  <Check className="w-3.5 h-3.5" /> Vérifiée Chronopost
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Saved Payment Cards */}
      {activeTab === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customer.savedCards.map((card) => (
            <div key={card.id} className="bg-stone-900 text-white rounded-xl p-6 border border-stone-800 shadow-md relative overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-mono uppercase text-amber-300 tracking-wider">
                  {card.brand.toUpperCase()}
                </span>
                {card.isDefault && (
                  <span className="bg-amber-400/20 text-amber-200 border border-amber-400/30 text-[10px] px-2 py-0.5 rounded font-medium">
                    Carte par défaut
                  </span>
                )}
              </div>

              <div className="font-mono text-lg tracking-[0.2em] mb-4 text-stone-200">
                •••• •••• •••• {card.last4}
              </div>

              <div className="flex justify-between items-end text-xs text-stone-400">
                <div>
                  <span className="text-[10px] block text-stone-500 uppercase">Titulaire</span>
                  <span className="text-white font-medium">{card.cardHolder}</span>
                </div>
                <div>
                  <span className="text-[10px] block text-stone-500 uppercase">Expire</span>
                  <span className="font-mono text-white">{card.expiry}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Invoice / Receipt Modal */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-stone-200">
            <div className="flex justify-between items-start pb-4 border-b border-stone-200 mb-6">
              <div>
                <span className="text-xs uppercase font-bold tracking-wide text-red-700">
                  ÉlectroMarket
                </span>
                <h3 className="font-serif text-xl font-medium text-stone-900 mt-0.5">
                  Reçu & Facture N° {selectedInvoiceOrder.id}
                </h3>
                <p className="text-xs text-stone-500">
                  Émis le {new Date(selectedInvoiceOrder.createdAt).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <button
                onClick={() => setSelectedInvoiceOrder(null)}
                className="p-1 text-stone-400 hover:text-stone-900 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs mb-6 bg-stone-50 p-4 rounded-xl">
              <div>
                <span className="text-stone-400 block mb-1">Destinataire :</span>
                <p className="font-medium text-stone-900">{selectedInvoiceOrder.shippingAddress.fullName}</p>
                <p>{selectedInvoiceOrder.shippingAddress.street}</p>
                <p>{selectedInvoiceOrder.shippingAddress.postalCode} {selectedInvoiceOrder.shippingAddress.city}</p>
              </div>
              <div>
                <span className="text-stone-400 block mb-1">Règlement :</span>
                <p className="font-medium text-stone-900 uppercase">
                  CB {selectedInvoiceOrder.paymentDetails.cardBrand} ({selectedInvoiceOrder.paymentDetails.cardNumberMasked})
                </p>
                <p className="text-emerald-700 font-medium">Statut : Payé & Rapproché 3DS</p>
                <p className="text-stone-400 font-mono text-[11px]">Auth: {selectedInvoiceOrder.paymentDetails.authCode}</p>
              </div>
            </div>

            <div className="divide-y divide-stone-100 text-xs mb-6">
              {selectedInvoiceOrder.items.map((it, i) => (
                <div key={i} className="py-2.5 flex justify-between">
                  <span>{it.quantity}× {it.product.name} ({it.product.sku})</span>
                  <span className="font-mono font-medium">{(it.product.price * it.quantity).toLocaleString('fr-FR')} €</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-stone-200 space-y-1.5 text-xs text-stone-600 mb-6">
              <div className="flex justify-between">
                <span>Sous-total HT</span>
                <span className="font-mono">{Math.round(selectedInvoiceOrder.subtotal * 0.8).toLocaleString('fr-FR')} €</span>
              </div>
              <div className="flex justify-between">
                <span>TVA 20%</span>
                <span className="font-mono">{selectedInvoiceOrder.tax.toLocaleString('fr-FR')} €</span>
              </div>
              <div className="flex justify-between">
                <span>Frais d'expédition</span>
                <span className="font-mono">{selectedInvoiceOrder.shippingFee === 0 ? 'Offerts' : `${selectedInvoiceOrder.shippingFee} €`}</span>
              </div>
              <div className="pt-2 border-t border-stone-200 flex justify-between font-bold text-sm text-stone-900">
                <span>Total TTC Réglé</span>
                <span className="font-mono text-base">{selectedInvoiceOrder.total.toLocaleString('fr-FR')} €</span>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => {
                  alert('Impression du reçu PDF initiée.');
                  setSelectedInvoiceOrder(null);
                }}
                className="px-5 py-2.5 bg-stone-900 hover:bg-stone-850 text-white rounded-lg text-xs font-medium cursor-pointer shadow"
              >
                Télécharger / Imprimer la facture officielle
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
