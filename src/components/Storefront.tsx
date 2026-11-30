import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Truck, RotateCcw, Headphones, Store, ShieldCheck, CreditCard, Wrench, ChevronRight, Tag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Hero } from './Hero';
import { ProductCard } from './ProductCard';

export const Storefront: React.FC = () => {
  const { products, setSelectedProduct } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [visibleCount, setVisibleCount] = useState<number>(12);

  useEffect(() => { setVisibleCount(12); }, [selectedCategory, searchQuery, sortBy]);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(q) ||
                          p.subtitle.toLowerCase().includes(q) ||
                          p.sku.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const categories = [
    { id: 'all', label: 'Tous les produits' },
    { id: 'noel-fetes', label: 'Noel & Fetes' },
    { id: 'idees-cadeaux', label: 'Idees cadeaux' },
    { id: 'gros-electromenager', label: 'Gros électroménager' },
    { id: 'petit-electromenager', label: 'Petit électroménager' },
    { id: 'tv-son', label: 'TV & Son' },
    { id: 'informatique', label: 'Informatique' },
    { id: 'smartphone', label: 'Smartphones' },
    { id: 'cuisine-maison', label: 'Cuisine & Maison' }
  ];

  const univers = [
    { id: 'gros-electromenager', title: 'Gros électroménager', desc: 'Lave-linge, frigo, cuisson...', img: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80' },
    { id: 'tv-son', title: 'TV, image & son', desc: 'TV OLED, barres de son, casques', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80' },
    { id: 'informatique', title: 'Informatique', desc: 'PC portables, écrans, stockage', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80' },
    { id: 'smartphone', title: 'Smartphones & objets connectés', desc: 'Mobiles, montres, accessoires', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80' },
    { id: 'petit-electromenager', title: 'Petit électroménager', desc: 'Airfryer, café, aspirateurs', img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80' },
    { id: 'cuisine-maison', title: 'Cuisine & maison', desc: 'Entretien, confort, quotidien', img: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=80' },
    { id: 'noel-fetes', title: 'Noel & Fetes', desc: 'Decorations, sapins, cadeaux', img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=900&q=80' },
    { id: 'idees-cadeaux', title: 'Idees cadeaux', desc: 'Tech, jeux, coffrets', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80' },
  ];

  const deals = [...products].filter(p => p.originalPrice).sort((a, b) => ((b.originalPrice! - b.price) - (a.originalPrice! - a.price))).slice(0, 4);

  return (
    <div className="bg-gray-100">
      <Hero />

      {/* Bandeau Noel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="rounded-2xl bg-gradient-to-r from-red-700 via-red-600 to-green-700 text-white p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 uppercase tracking-wide">
              Noel & Fetes
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">Idees cadeaux & decorations de Noel</h2>
            <p className="text-sm text-white/90 mt-1 max-w-2xl">Sapins, guirlandes, chocolats, cadeaux tech et bien plus. Livraison avant Noel garantie sur une selection de produits.</p>
          </div>
          <button
            onClick={() => { setSelectedCategory('noel-fetes'); document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="px-5 py-3 rounded-md bg-white text-red-700 font-semibold text-sm hover:bg-red-50 transition-colors whitespace-nowrap"
          >
            Voir les offres Noel
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Nos univers</h2>
            <p className="text-sm text-gray-600">Retrouvez tous les produits pour équiper votre maison</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {univers.map((u) => (
            <button
              key={u.id}
              onClick={() => { setSelectedCategory(u.id); document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="text-left bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md hover:border-red-200 transition-all group"
            >
              <div className="h-24 bg-gray-100 overflow-hidden">
                <img src={u.img} alt={u.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform" referrerPolicy="no-referrer" loading="lazy" />
              </div>
              <div className="p-3">
                <div className="text-sm font-semibold text-gray-900 leading-snug">{u.title}</div>
                <div className="text-[11px] text-gray-500 mt-0.5 line-clamp-2">{u.desc}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {deals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-2">
          <div className="bg-white border border-red-100 rounded-2xl p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#d71920] bg-red-50 px-2.5 py-1 rounded-full mb-2">
                  <Tag className="w-3.5 h-3.5" /> Bons plans & offres
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Nos meilleures offres du moment</h2>
                <p className="text-sm text-gray-600">Promotions, remises immédiates et produits populaires</p>
              </div>
              <a href="#catalogue" className="inline-flex items-center gap-1 text-sm font-semibold text-[#d71920] hover:underline">Voir tous les produits <ChevronRight className="w-4 h-4" /></a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {deals.map((p) => {
                const discount = p.originalPrice ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
                return (
                  <button key={p.id} onClick={() => setSelectedProduct(p)} className="text-left border border-gray-200 rounded-xl p-3 hover:border-red-200 hover:shadow-sm transition-all">
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-50 mb-3">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      {discount > 0 && <span className="absolute top-2 left-2 bg-[#d71920] text-white text-xs font-bold px-2 py-1 rounded">-{discount}%</span>}
                    </div>
                    <div className="text-sm font-semibold text-gray-900 line-clamp-2 min-h-[2.5rem]">{p.name}</div>
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-600"><Star className="w-3.5 h-3.5 text-amber-500 fill-current" /> {p.rating.toFixed(1)} <span className="text-gray-400">({p.reviewsCount})</span></div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-lg font-extrabold text-gray-900">{p.price.toLocaleString('fr-FR')} €</span>
                      {p.originalPrice && <span className="text-xs text-gray-400 line-through">{p.originalPrice.toLocaleString('fr-FR')} €</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section id="catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 mb-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-[#d71920] mb-1">Catalogue</div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Tous nos produits</h2>
              <p className="text-sm text-gray-600 mt-1">Comparez, ajoutez au panier et profitez de nos services de livraison, retrait et suivi.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:min-w-[260px]">
                <input
                  type="text"
                  placeholder="Rechercher un produit, une marque, une référence..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="px-3 py-2.5 text-sm bg-white border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400 cursor-pointer"
                >
                  <option value="featured">Pertinence</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="rating">Mieux notes</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pt-4 mt-4 border-t border-gray-100">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-sm font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer border ${
                  selectedCategory === cat.id
                    ? 'bg-[#d71920] text-white border-[#d71920]'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200 p-8">
            <p className="text-sm text-gray-600 mb-4">Aucun produit ne correspond à votre recherche.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="px-4 py-2 bg-[#d71920] text-white text-sm rounded-md font-medium hover:bg-[#c5161c]"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
              {filteredProducts.slice(0, visibleCount).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {visibleCount < filteredProducts.length && (
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => setVisibleCount(v => v + 12)}
                  className="px-6 py-3 bg-white border border-gray-300 text-gray-800 text-sm font-semibold rounded-md hover:bg-gray-50 hover:border-red-300 transition-colors"
                >
                  Voir plus ({filteredProducts.length - visibleCount} restants)
                </button>
              </div>
            )}
          </>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6">
          <div className="mb-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-[#d71920] mb-1">Nos services</div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Des services pour vous accompagner à chaque étape</h2>
            <p className="text-sm text-gray-600 mt-1">Livraison, retrait, paiement, installation et assistance après l’achat.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-xl p-4 flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><Truck className="w-5 h-5" /></div>
              <div><h3 className="font-semibold text-gray-900">Livraison à domicile</h3><p className="text-sm text-gray-600 mt-1">Choisissez le mode de livraison adapté : standard, express ou sur RDV selon les produits.</p></div>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><Store className="w-5 h-5" /></div>
              <div><h3 className="font-semibold text-gray-900">Retrait 1h en magasin</h3><p className="text-sm text-gray-600 mt-1">Commandez en ligne et récupérez vos produits rapidement dans votre magasin.</p></div>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><CreditCard className="w-5 h-5" /></div>
              <div><h3 className="font-semibold text-gray-900">Paiement sécurisé & facilité</h3><p className="text-sm text-gray-600 mt-1">Paiement par carte sécurisé et solutions de paiement en plusieurs fois selon éligibilité.</p></div>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><Wrench className="w-5 h-5" /></div>
              <div><h3 className="font-semibold text-gray-900">Installation & mise en service</h3><p className="text-sm text-gray-600 mt-1">Des services pour installer vos équipements et les utiliser sereinement.</p></div>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><ShieldCheck className="w-5 h-5" /></div>
              <div><h3 className="font-semibold text-gray-900">Garanties & protection</h3><p className="text-sm text-gray-600 mt-1">Protégez vos achats avec nos garanties et extensions selon les produits.</p></div>
            </div>
            <div className="border border-gray-200 rounded-xl p-4 flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><Headphones className="w-5 h-5" /></div>
              <div><h3 className="font-semibold text-gray-900">Conseil & service après-vente</h3><p className="text-sm text-gray-600 mt-1">Une équipe disponible pour vous conseiller, vous aider et suivre vos demandes.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-[#d71920] to-[#b31319] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold">Restez informé des bons plans ÉlectroMarket</h3>
              <p className="text-sm text-white/90 mt-1 max-w-2xl">Recevez nos offres, nouveautés et conseils pour l’électroménager, la high-tech et la maison.</p>
            </div>
            <div className="w-full md:w-auto flex gap-2">
              <input type="email" placeholder="Votre adresse e-mail" className="flex-1 md:w-72 px-4 py-3 rounded-md text-gray-900 bg-white placeholder:text-gray-400 text-sm focus:outline-none" readOnly />
              <button className="px-5 py-3 rounded-md bg-gray-900 hover:bg-black text-white font-semibold text-sm whitespace-nowrap">S'inscrire</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
