import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, ShoppingCart, Truck, Store } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    freeShippingThreshold,
    shippingFee,
    setIsCheckoutOpen,
    setCurrentView
  } = useStore();

  if (!isCartOpen) return null;

  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);
  const freeShippingProgress = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm flex justify-end">
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-gray-200 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-gray-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Mon panier</h2>
              <p className="text-xs text-gray-500">{cart.reduce((s, i) => s + i.quantity, 0)} article(s)</p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-gray-500 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Fermer le panier"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-green-50 border-b border-green-100 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-green-900 mb-2">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-green-700" />
              {amountNeededForFreeShipping === 0
                ? 'Livraison offerte sur votre commande'
                : `Plus que ${amountNeededForFreeShipping.toLocaleString('fr-FR')} € pour la livraison offerte`}
            </span>
            <span className="font-semibold text-green-700">{Math.round(freeShippingProgress)}%</span>
          </div>
          <div className="w-full h-2 bg-green-200/70 rounded-full overflow-hidden">
            <div className="h-full bg-green-600 transition-all duration-300 rounded-full" style={{ width: `${freeShippingProgress}%` }} />
          </div>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-gray-600">
            <span className="flex items-center gap-1"><Store className="w-3.5 h-3.5" /> Retrait magasin disponible</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
              <div className="w-16 h-16 rounded-full bg-white border border-gray-200 flex items-center justify-center mb-4 text-gray-400">
                <ShoppingCart className="w-8 h-8 stroke-1" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Votre panier est vide</h3>
              <p className="text-sm text-gray-500 max-w-xs mb-6">Découvrez nos produits et profitez de la livraison rapide ou du retrait en magasin.</p>
              <button
                onClick={() => { setIsCartOpen(false); setCurrentView('shop'); }}
                className="px-5 py-2.5 bg-[#d71920] text-white rounded-md text-sm font-semibold hover:bg-[#c5161c] transition-colors cursor-pointer"
              >
                Continuer mes achats
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="flex gap-3 p-3 rounded-xl border border-gray-200 bg-white">
                <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-lg object-cover bg-gray-100 shrink-0 border border-gray-200" referrerPolicy="no-referrer" />
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 line-clamp-2">{item.product.name}</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">Ref. {item.product.sku}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-gray-400 hover:text-red-600 transition-colors p-1" title="Supprimer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2 gap-2">
                    <div className="flex items-center border border-gray-300 rounded-md bg-white">
                      <button onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)} className="p-1.5 hover:bg-gray-100 text-gray-700 rounded-l"><Minus className="w-3.5 h-3.5" /></button>
                      <span className="px-2.5 text-xs font-semibold text-gray-900 min-w-[28px] text-center">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)} disabled={item.quantity >= item.product.stock} className="p-1.5 hover:bg-gray-100 text-gray-700 rounded-r disabled:opacity-30"><Plus className="w-3.5 h-3.5" /></button>
                    </div>
                    <span className="text-sm font-bold text-gray-900 tabular-nums">{(item.product.price * item.quantity).toLocaleString('fr-FR')} €</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-gray-200 bg-white space-y-3">
            <div className="space-y-1.5 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span className="font-semibold text-gray-900 tabular-nums">{cartSubtotal.toLocaleString('fr-FR')} €</span>
              </div>
              <div className="flex justify-between">
                <span>Livraison</span>
                <span className="font-semibold tabular-nums">{shippingFee === 0 ? <span className="text-green-700">Offerte</span> : `${shippingFee.toLocaleString('fr-FR')} €`}</span>
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Dont TVA incluse (estimée)</span>
                <span className="tabular-nums">{Math.round(cartSubtotal * 0.2).toLocaleString('fr-FR')} €</span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-200 flex justify-between items-baseline">
              <span className="text-base font-bold text-gray-900">Total TTC</span>
              <span className="text-xl font-extrabold text-gray-900 tabular-nums">{(cartSubtotal + shippingFee).toLocaleString('fr-FR')} €</span>
            </div>

            <button
              onClick={handleProceedToCheckout}
              className="w-full py-3.5 px-4 bg-[#d71920] hover:bg-[#c5161c] text-white rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm group"
            >
              <span>Valider mon panier</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
              <span>Paiement sécurisé 3D Secure · Données protégées</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
