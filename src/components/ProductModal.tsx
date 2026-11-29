import React, { useState } from 'react';
import { X, ShieldCheck, Truck, RotateCcw, Plus, Minus, ShoppingBag, Star, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProductModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart, setIsCheckoutOpen } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [addedSuccess, setAddedSuccess] = useState(false);

  if (!selectedProduct) return null;

  const isLowStock = selectedProduct.stock > 0 && selectedProduct.stock <= 4;
  const isOutOfStock = selectedProduct.stock <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(selectedProduct, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addToCart(selectedProduct, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div 
        className="relative bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-10 p-2 text-stone-500 hover:text-stone-900 bg-white/80 hover:bg-white rounded-full transition-colors cursor-pointer shadow-sm"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Left Column: Image */}
          <div className="md:col-span-6 bg-stone-100 relative min-h-[340px] md:min-h-[500px]">
            <img 
              src={selectedProduct.image} 
              alt={selectedProduct.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {selectedProduct.badge && (
              <div className="absolute top-4 left-4 bg-stone-900 text-stone-100 text-xs px-3 py-1 rounded font-medium">
                {selectedProduct.badge}
              </div>
            )}
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh]">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
                <span className="uppercase tracking-wider font-semibold text-stone-700">
                  {selectedProduct.category} · Ref: {selectedProduct.sku}
                </span>
                <div className="flex items-center gap-1 text-amber-500 font-medium">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{selectedProduct.rating}</span>
                  <span className="text-stone-400">({selectedProduct.reviewsCount} avis)</span>
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 mb-1">
                {selectedProduct.name}
              </h2>

              <p className="text-sm text-stone-500 mb-4">
                {selectedProduct.subtitle}
              </p>

              {/* Price & Stock */}
              <div className="flex items-baseline gap-3 pb-4 mb-4 border-b border-stone-100">
                <span className="font-mono text-2xl font-bold text-stone-900 tabular-nums">
                  {selectedProduct.price.toLocaleString('fr-FR')} €
                </span>
                {selectedProduct.originalPrice && (
                  <span className="font-mono text-sm text-stone-400 line-through tabular-nums">
                    {selectedProduct.originalPrice.toLocaleString('fr-FR')} €
                  </span>
                )}

                <div className="ml-auto text-xs">
                  {isOutOfStock ? (
                    <span className="text-red-600 font-semibold">Rupture de stock</span>
                  ) : isLowStock ? (
                    <span className="text-amber-700 font-semibold">Stock critique ({selectedProduct.stock} ex.)</span>
                  ) : (
                    <span className="text-emerald-700 font-medium">En stock ({selectedProduct.stock} ex.)</span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-6">
                {selectedProduct.description}
              </p>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 mb-2.5">
                  Points forts & Spécifications
                </h4>
                <ul className="space-y-1.5 text-xs text-stone-600">
                  {selectedProduct.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">·</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedProduct.materials && (
                <div className="text-xs text-stone-500 mb-4 pb-4 border-b border-stone-100">
                  <strong>Matériaux :</strong> {selectedProduct.materials}
                </div>
              )}
            </div>

            {/* Purchase CTA module */}
            <div className="pt-2">
              <div className="flex items-center gap-3 mb-3">
                {/* Quantity selector */}
                <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-stone-50">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={isOutOfStock || quantity <= 1}
                    className="p-2.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3.5 text-sm font-semibold text-stone-900 font-mono tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(selectedProduct.stock, quantity + 1))}
                    disabled={isOutOfStock || quantity >= selectedProduct.stock}
                    className="p-2.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to cart */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 px-4 rounded-lg font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                    addedSuccess
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#d71920] hover:bg-[#c5161c] text-white disabled:bg-gray-300 disabled:cursor-not-allowed'
                  }`}
                >
                  {addedSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      Ajouté au panier !
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      Ajouter au panier · {(selectedProduct.price * quantity).toLocaleString('fr-FR')} €
                    </>
                  )}
                </button>
              </div>

              {/* Direct buy button */}
              {!isOutOfStock && (
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full py-2.5 px-4 bg-gray-900 hover:bg-black text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer mb-4"
                >
                  Acheter maintenant
                </button>
              )}

              {/* Reassurance points */}
              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-gray-100 text-[11px] text-gray-600 text-center">
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#d71920]" />
                  <span>Paiement sécurisé</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-gray-700" />
                  <span>Livraison & retrait</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <RotateCcw className="w-4 h-4 text-gray-700" />
                  <span>Retours facilités</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
