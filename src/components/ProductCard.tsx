import React from 'react';
import { Plus, Eye, Check, Star, Truck } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

const categoryLabels: Record<string, string> = {
  'gros-electromenager': 'Gros électroménager',
  'petit-electromenager': 'Petit électroménager',
  'tv-son': 'TV & Son',
  'informatique': 'Informatique',
  'smartphone': 'Smartphones',
  'cuisine-maison': 'Cuisine & Maison',
};

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProduct } = useStore();
  const [addedRecently, setAddedRecently] = React.useState(false);

  const isLowStock = product.stock > 0 && product.stock <= 4;
  const isOutOfStock = product.stock <= 0;
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    addToCart(product, 1);
    setAddedRecently(true);
    setTimeout(() => setAddedRecently(false), 1600);
  };

  return (
    <div
      onClick={() => setSelectedProduct(product)}
      className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-red-200 hover:shadow-md transition-all duration-200 flex flex-col cursor-pointer"
    >
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        <div className="absolute top-2 left-2 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="bg-[#d71920] text-white text-[11px] font-bold px-2 py-1 rounded">-{discount}%</span>
          )}
          {product.badge && (
            <span className="bg-gray-900/90 text-white text-[11px] px-2 py-1 rounded font-medium">{product.badge}</span>
          )}
        </div>

        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
            className="bg-white/95 hover:bg-white text-gray-800 p-2 rounded-md shadow-sm border border-gray-200"
            title="Voir le produit"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="text-[11px] uppercase tracking-wide text-gray-500 font-semibold mb-1">
          {categoryLabels[product.category] ?? product.category}
        </div>
        <h3 className="font-semibold text-gray-900 leading-snug line-clamp-2 min-h-[2.5rem] group-hover:text-[#d71920] transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2 min-h-[2rem]">{product.subtitle}</p>

        <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-600">
          <div className="flex items-center text-amber-500">
            <Star className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="font-medium text-gray-800">{product.rating.toFixed(1)}</span>
          <span className="text-gray-400">({product.reviewsCount} avis)</span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-gray-900 tabular-nums">{product.price.toLocaleString('fr-FR')} €</span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through tabular-nums">{product.originalPrice.toLocaleString('fr-FR')} €</span>
              )}
            </div>
            <div className="text-[11px] text-gray-500 mt-0.5">Dont éco-participation incluse</div>
          </div>
          <div className="text-right text-xs">
            {isOutOfStock ? (
              <span className="font-semibold text-red-600">Indisponible</span>
            ) : isLowStock ? (
              <span className="font-semibold text-amber-700">Plus que {product.stock}</span>
            ) : (
              <span className="text-green-700 font-medium">En stock</span>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-gray-600">
          <Truck className="w-3.5 h-3.5 text-green-700" />
          <span>Livraison rapide ou retrait magasin</span>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isOutOfStock || addedRecently}
            className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-md text-sm font-semibold transition-colors ${
              isOutOfStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : addedRecently
                  ? 'bg-green-600 text-white'
                  : 'bg-[#d71920] hover:bg-[#c5161c] text-white'
            }`}
          >
            {addedRecently ? <><Check className="w-4 h-4" /> Ajouté</> : <><Plus className="w-4 h-4" /> Ajouter au panier</>}
          </button>
        </div>
      </div>
    </div>
  );
};
