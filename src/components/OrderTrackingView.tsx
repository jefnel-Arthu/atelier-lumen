import React, { useState, useEffect } from 'react';
import { 
  Truck, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Search, 
  Package, 
  ShieldCheck, 
  Play, 
  Pause, 
  RotateCcw, 
  Mail, 
  Phone, 
  Navigation,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const OrderTrackingView: React.FC = () => {
  const { 
    orders, 
    activeTrackingOrderId, 
    setActiveTrackingOrderId, 
    advanceOrderCheckpoint, 
    updateOrderStatus,
    setIsEmailDrawerOpen,
    setCurrentView
  } = useStore();

  const [searchInput, setSearchInput] = useState('');
  const [isAutoSimulating, setIsAutoSimulating] = useState(false);
  const [countdown, setCountdown] = useState(6);

  // Active order lookup
  const activeOrder = orders.find(o => o.id === activeTrackingOrderId) || orders[0];

  // Automatic live progress simulation loop
  useEffect(() => {
    let interval: any;
    if (isAutoSimulating && activeOrder && activeOrder.status !== 'livree') {
      interval = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            advanceOrderCheckpoint(activeOrder.id);
            return 6;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setCountdown(6);
    }
    return () => clearInterval(interval);
  }, [isAutoSimulating, activeOrder, advanceOrderCheckpoint]);

  // Stop auto simulation if order is delivered
  useEffect(() => {
    if (activeOrder && activeOrder.status === 'livree') {
      setIsAutoSimulating(false);
    }
  }, [activeOrder?.status]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim().toUpperCase();
    const match = orders.find(o => o.id.toUpperCase() === query || o.carrier.trackingNumber.toUpperCase() === query);
    if (match) {
      setActiveTrackingOrderId(match.id);
      setSearchInput('');
    } else {
      alert(`Aucune commande trouvée pour le numéro "${searchInput}". Vérifiez votre référence.`);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'payee':
        return { label: 'Paiement Validé', color: 'text-blue-700 bg-blue-50 border-blue-200' };
      case 'preparation':
        return { label: 'En Préparation à l\'Atelier', color: 'text-amber-800 bg-amber-50 border-amber-200' };
      case 'expediee':
        return { label: 'Expédiée / En Transit', color: 'text-indigo-700 bg-indigo-50 border-indigo-200' };
      case 'livraison':
        return { label: 'Livreur en Tournée Finale', color: 'text-purple-700 bg-purple-50 border-purple-200' };
      case 'livree':
        return { label: 'Colis Livré en Main Propre', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' };
      default:
        return { label: status, color: 'text-stone-700 bg-stone-100 border-stone-200' };
    }
  };

  if (!activeOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <Package className="w-12 h-12 text-stone-400 mx-auto mb-4" />
        <h2 className="font-serif text-xl text-stone-900 mb-2">Aucune commande active</h2>
        <p className="text-sm text-stone-500 mb-6">Passez votre première commande pour suivre son expédition en direct.</p>
        <button
          onClick={() => setCurrentView('shop')}
          className="px-5 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-medium"
        >
          Accéder à la boutique
        </button>
      </div>
    );
  }

  const badge = getStatusBadge(activeOrder.status);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-stone-200">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-700 font-semibold mb-1">
            <Navigation className="w-3.5 h-3.5 text-amber-600" />
            <span>Suivi Logistique en Direct</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            Acheminement en Temps Réel
          </h1>
          <p className="text-xs sm:text-sm text-stone-500">
            Mises à jour instantanées avec géolocalisation et notifications e-mail à chaque étape.
          </p>
        </div>

        {/* Order search box */}
        <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-md w-full md:w-auto">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Ex: CMD-2026-8941 ou CHR-..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white border border-stone-300 rounded-lg text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-stone-900 hover:bg-stone-850 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer shrink-0"
          >
            Rechercher
          </button>
        </form>
      </div>

      {/* Select other recent orders tab strip if multiple exist */}
      {orders.length > 1 && (
        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-2">
          <span className="text-xs text-stone-500 whitespace-nowrap mr-1 font-medium">Vos commandes :</span>
          {orders.map(o => (
            <button
              key={o.id}
              onClick={() => setActiveTrackingOrderId(o.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors whitespace-nowrap cursor-pointer border ${
                o.id === activeOrder.id 
                  ? 'bg-stone-900 text-white border-stone-900' 
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50'
              }`}
            >
              {o.id} ({o.status})
            </button>
          ))}
        </div>
      )}

      {/* Main Grid: Left Timeline + Right Simulated Map & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (7 cols): Order Status Card & Checkpoints Timeline */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Status Header Box */}
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-stone-100">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold block">
                  Numéro de Commande
                </span>
                <span className="font-mono text-lg font-bold text-stone-900">
                  {activeOrder.id}
                </span>
              </div>

              <div className={`px-3 py-1 rounded-md text-xs font-medium border ${badge.color}`}>
                {badge.label}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-stone-400 block mb-0.5">Transporteur :</span>
                <span className="font-medium text-stone-900">{activeOrder.carrier.name}</span>
              </div>
              <div>
                <span className="text-stone-400 block mb-0.5">N° de Suivi :</span>
                <span className="font-mono font-bold text-stone-900">{activeOrder.carrier.trackingNumber}</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-stone-400 block mb-0.5">Livraison estimée :</span>
                <span className="font-medium text-amber-800">{activeOrder.carrier.estimatedDelivery}</span>
              </div>
            </div>

            {activeOrder.carrier.courierName && (
              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs bg-stone-50 p-2.5 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-stone-200 flex items-center justify-center font-bold text-stone-700 text-xs">
                    {activeOrder.carrier.courierName[0]}
                  </div>
                  <div>
                    <span className="font-medium text-stone-900 block">{activeOrder.carrier.courierName}</span>
                    <span className="text-stone-500 text-[11px]">Chauffeur Chronopost attitré</span>
                  </div>
                </div>
                {activeOrder.carrier.courierPhone && (
                  <span className="text-stone-600 font-mono text-[11px] flex items-center gap-1">
                    <Phone className="w-3 h-3 text-stone-400" />
                    {activeOrder.carrier.courierPhone}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Real-time Timeline Checkpoints */}
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
            <h3 className="font-serif text-base font-medium text-stone-900 mb-6 flex items-center justify-between">
              <span>Étapes d'acheminement certifiées</span>
              <span className="text-xs font-sans text-stone-400 font-normal">Actualisation en temps réel</span>
            </h3>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-stone-200 before:pointer-events-none">
              {activeOrder.checkpoints.map((cp, idx) => {
                const isDone = cp.completed;
                const isCurrent = cp.current;

                return (
                  <div key={cp.id} className="relative flex items-start gap-4">
                    {/* Checkpoint Dot */}
                    <div className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                      isDone 
                        ? 'bg-emerald-600 text-white shadow-sm' 
                        : isCurrent 
                        ? 'bg-amber-500 text-stone-950 ring-4 ring-amber-100 shadow-md' 
                        : 'bg-stone-100 text-stone-400 border border-stone-300'
                    }`}>
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : isCurrent ? (
                        <span className="w-2 h-2 rounded-full bg-stone-950 animate-ping" />
                      ) : (
                        <span>{idx + 1}</span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-1 mb-1">
                        <h4 className={`text-sm font-medium ${isCurrent ? 'text-amber-900 font-semibold' : isDone ? 'text-stone-900' : 'text-stone-400'}`}>
                          {cp.title}
                        </h4>
                        <span className="text-[11px] text-stone-400 font-mono">
                          {cp.timestamp}
                        </span>
                      </div>

                      <p className="text-xs text-stone-500 mb-1 leading-relaxed">
                        {cp.description}
                      </p>

                      <div className="flex items-center gap-1.5 text-[11px] text-stone-400">
                        <MapPin className="w-3 h-3 text-stone-400 shrink-0" />
                        <span>{cp.location}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order items recap */}
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
            <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 mb-3">
              Articles dans ce colis ({activeOrder.items.reduce((s, i) => s + i.quantity, 0)})
            </h4>
            <div className="divide-y divide-stone-100">
              {activeOrder.items.map((item, i) => (
                <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-10 h-10 object-cover rounded bg-stone-100 border border-stone-200"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="font-medium text-stone-900 block">{item.product.name}</span>
                      <span className="text-stone-400">Qté: {item.quantity} · Réf: {item.product.sku}</span>
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-stone-900">
                    {(item.product.price * item.quantity).toLocaleString('fr-FR')} €
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-stone-100 flex justify-between text-xs font-semibold text-stone-900">
              <span>Total réglé par Carte Bancaire :</span>
              <span className="font-mono text-sm">{activeOrder.total.toLocaleString('fr-FR')} €</span>
            </div>
          </div>

        </div>

        {/* Right Column (5 cols): Interactive Live Simulator & Simulated Map */}
        <div className="lg:col-span-5 space-y-6">

          {/* Live Simulator Controls Card */}
          <div className="bg-stone-900 text-stone-100 rounded-xl p-5 border border-stone-800 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] uppercase tracking-wider text-amber-300 font-semibold flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 fill-current" />
                Démonstration Interactive
              </span>
              {isAutoSimulating && (
                <span className="text-xs font-mono text-amber-300 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded">
                  Prochaine étape dans {countdown}s
                </span>
              )}
            </div>

            <h3 className="font-serif text-base font-medium text-stone-100 mb-2">
              Simulation d'Acheminement en Temps Réel
            </h3>
            <p className="text-xs text-stone-400 mb-5 leading-relaxed">
              Testez l'expérience client en faisant progresser le colis. Chaque étape actualise la chronologie et déclenche automatiquement un e-mail de notification officiel.
            </p>

            <div className="space-y-2.5">
              <button
                onClick={() => setIsAutoSimulating(!isAutoSimulating)}
                disabled={activeOrder.status === 'livree'}
                className={`w-full py-2.5 px-4 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isAutoSimulating 
                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300 font-semibold' 
                    : 'bg-stone-800 hover:bg-stone-750 text-stone-200 border border-stone-700 disabled:opacity-50'
                }`}
              >
                {isAutoSimulating ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Mettre la simulation en pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Lancer la simulation continue (toutes les 6s)
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => advanceOrderCheckpoint(activeOrder.id)}
                  disabled={activeOrder.status === 'livree'}
                  className="py-2 px-3 bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-stone-300 text-xs rounded-lg transition-colors cursor-pointer text-center"
                >
                  Avancer d'une étape →
                </button>
                <button
                  onClick={() => updateOrderStatus(activeOrder.id, 'payee')}
                  className="py-2 px-3 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Réinitialiser l'étape
                </button>
              </div>

              <button
                onClick={() => setIsEmailDrawerOpen(true)}
                className="w-full mt-2 py-2 px-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 border border-amber-500/30 text-xs rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                Voir les e-mails de notification générés
              </button>
            </div>
          </div>

          {/* Interactive Simulated Courier Route Map */}
          <div className="bg-white rounded-xl border border-stone-200 p-5 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-600" />
                Carte Géolocalisée Chronopost
              </h4>
              <span className="text-[11px] font-mono text-emerald-700 font-medium">GPS Actif</span>
            </div>

            {/* Stylized Vector Route Canvas */}
            <div className="relative h-56 bg-stone-100 rounded-lg overflow-hidden border border-stone-200 flex flex-col justify-between p-4">
              {/* Background map grid pattern */}
              <div 
                className="absolute inset-0 opacity-40 pointer-events-none" 
                style={{
                  backgroundImage: 'radial-gradient(#a8a29e 1px, transparent 1px)',
                  backgroundSize: '16px 16px'
                }} 
              />

              {/* Road line curve */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <path
                  d="M 40 40 Q 140 120 280 90 T 420 180"
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M 40 40 Q 140 120 280 90 T 420 180"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  strokeDasharray="6,6"
                  className={isAutoSimulating ? 'animate-pulse' : ''}
                />
              </svg>

              {/* Hub Marker */}
              <div className="relative z-10 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-stone-900 text-white flex items-center justify-center text-[10px] font-bold shadow">
                  A
                </div>
                <div className="bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[11px] font-medium shadow-sm border border-stone-200">
                  Hub Roissy CDG (Départ)
                </div>
              </div>

              {/* Animated Courier Van Position */}
              <div 
                className="relative z-10 self-center transition-all duration-700"
                style={{
                  transform: activeOrder.status === 'payee' 
                    ? 'translate(-120px, -40px)' 
                    : activeOrder.status === 'preparation'
                    ? 'translate(-60px, -20px)'
                    : activeOrder.status === 'expediee'
                    ? 'translate(0px, 0px)'
                    : activeOrder.status === 'livraison'
                    ? 'translate(60px, 20px)'
                    : 'translate(130px, 40px)'
                }}
              >
                <div className="bg-amber-500 text-stone-950 p-2 rounded-full shadow-lg flex items-center justify-center border-2 border-white ring-2 ring-amber-300">
                  <Truck className="w-4 h-4" />
                </div>
                <div className="absolute top-8 -left-12 bg-stone-900 text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap shadow-md">
                  {activeOrder.status === 'livree' ? 'Colis livré !' : 'Véhicule #481 en route'}
                </div>
              </div>

              {/* Destination Marker */}
              <div className="relative z-10 flex items-center gap-2 self-end">
                <div className="bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[11px] font-medium shadow-sm border border-stone-200 text-right">
                  {activeOrder.shippingAddress.street}, {activeOrder.shippingAddress.city}
                </div>
                <div className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] font-bold shadow">
                  B
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs text-stone-500 flex justify-between items-center">
              <span>Adresse de destination :</span>
              <strong className="text-stone-800 font-medium">
                {activeOrder.shippingAddress.city} ({activeOrder.shippingAddress.postalCode})
              </strong>
            </div>
          </div>

          {/* Delivery Assistance */}
          <div className="bg-stone-50 rounded-xl p-5 border border-stone-200 text-xs text-stone-600 space-y-2">
            <h4 className="font-semibold text-stone-800">Besoin d'instructions de livraison particulières ?</h4>
            <p>
              Pour reprogrammer le créneau ou déposer chez un gardien / voisin de confiance, contactez notre conciergerie ou le transporteur directement avec votre référence <strong>{activeOrder.carrier.trackingNumber}</strong>.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
