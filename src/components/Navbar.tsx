import React, { useState } from 'react';
import { ShoppingCart, Bell, ShieldCheck, Search, User, MapPin, Menu, ChevronDown, X, Truck, Store, Headphones, CreditCard } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const RAYONS = [
  { id: 'noel-fetes', title: 'Noel & Fetes', items: ['Sapins', 'Decorations', 'Guirlandes', 'Cadeaux', 'Chocolats', 'Champagne'] },
  { id: 'idees-cadeaux', title: 'Idees cadeaux', items: ['Tech', 'Jeux', 'Coffrets', 'Peluches', 'Puzzles', 'Livres'] },
  { id: 'gros-electromenager', title: 'Gros électroménager', items: ['Lave-linge', 'Sèche-linge', 'Lave-vaisselle', 'Réfrigérateur', 'Congélateur', 'Four & cuisson'] },
  { id: 'petit-electromenager', title: 'Petit électroménager', items: ['Café', 'Airfryer', 'Aspirateur', 'Fer à repasser', 'Robot cuisine', 'Beauté & bien-être'] },
  { id: 'tv-son', title: 'TV, image & son', items: ['Téléviseurs', 'Barres de son', 'Home cinéma', 'Casques audio', 'Enceintes', 'Photo'] },
  { id: 'informatique', title: 'Informatique', items: ['PC portables', 'PC de bureau', 'Écrans', 'Imprimantes', 'Stockage', 'Réseau'] },
  { id: 'smartphone', title: 'Téléphonie & objets connectés', items: ['Smartphones', 'Montres connectées', 'Tablettes', 'Accessoires', 'Forfaits & box'] },
  { id: 'cuisine-maison', title: 'Cuisine & maison', items: ['Entretien maison', 'Climatisation', 'Chauffage', 'Literie', 'Ustensiles cuisine'] },
];

export const Navbar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    cartCount,
    cartSubtotal,
    setIsCartOpen,
    unreadNotificationsCount,
    setIsEmailDrawerOpen
  } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: Array<{ id: 'shop' | 'tracking' | 'customer' | 'admin'; label: string }> = [
    { id: 'shop', label: 'Accueil' },
    { id: 'tracking', label: 'Suivi de commande' },
    { id: 'customer', label: 'Mon compte' },
    { id: 'admin', label: 'Espace pro' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="bg-[#d71920] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
            <span className="flex items-center gap-1.5 font-semibold"><ShieldCheck className="w-3.5 h-3.5" /> Paiement sécurisé</span>
            <span className="opacity-60">•</span>
            <span className="font-medium flex items-center gap-1"><Store className="w-3.5 h-3.5" /> Retrait 1h en magasin</span>
            <span className="hidden sm:inline opacity-60">•</span>
            <span className="hidden sm:inline flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Livraison dès demain</span>
            <span className="hidden lg:inline opacity-60">•</span>
            <span className="hidden lg:inline flex items-center gap-1"><CreditCard className="w-3.5 h-3.5" /> Paiement en 3x/4x</span>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button className="hover:underline">Besoin d'aide ?</button>
            <span className="opacity-60">|</span>
            <div className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              <span>Paris République</span>
              <ChevronDown className="w-3 h-3 opacity-80" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center gap-3 lg:gap-5">
          <button onClick={() => setCurrentView('shop')} className="shrink-0 flex items-center gap-2 cursor-pointer" aria-label="ÉlectroMarket accueil">
            <div className="w-10 h-10 rounded-lg bg-[#d71920] text-white font-extrabold flex items-center justify-center text-xl shadow-sm">E</div>
            <div className="leading-tight text-left">
              <div className="text-xl font-extrabold tracking-tight text-[#d71920]">ÉlectroMarket</div>
              <div className="text-[11px] text-gray-500 -mt-0.5 font-medium">Électroménager & High-Tech</div>
            </div>
          </button>

          <div className="flex-1 hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher un produit, une marque, une référence..."
                className="w-full h-11 pl-10 pr-24 rounded-md border-2 border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#d71920] text-sm"
                readOnly
              />
              <button className="absolute right-1 top-1 bottom-1 px-4 rounded bg-[#d71920] text-white text-sm font-semibold hover:bg-[#c5161c]">Rechercher</button>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 ml-auto">
            <button onClick={() => setIsEmailDrawerOpen(true)} className="relative h-11 px-2 sm:px-3 rounded-md hover:bg-gray-50 text-gray-700 flex flex-col items-center justify-center cursor-pointer min-w-[56px]" title="Notifications">
              <Bell className="w-5 h-5" />
              <span className="hidden lg:block text-[11px] mt-0.5">Alertes</span>
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-0.5 right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#d71920] text-white text-[10px] font-bold flex items-center justify-center">{unreadNotificationsCount}</span>
              )}
            </button>

            <button onClick={() => setCurrentView('customer')} className="h-11 px-2 sm:px-3 rounded-md hover:bg-gray-50 text-gray-700 flex flex-col items-center justify-center cursor-pointer min-w-[64px]">
              <User className="w-5 h-5" />
              <span className="hidden lg:block text-[11px] mt-0.5">Mon compte</span>
            </button>

            <button onClick={() => setIsCartOpen(true)} className="h-11 pl-3 pr-3 sm:pr-4 rounded-md bg-[#d71920] hover:bg-[#c5161c] text-white flex items-center gap-2 cursor-pointer font-semibold shadow-sm">
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-white text-[#d71920] text-[10px] font-bold flex items-center justify-center">{cartCount}</span>
                )}
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] font-medium opacity-90 hidden sm:block">Panier</span>
                <span className="text-xs sm:text-sm font-bold tabular-nums">{cartSubtotal.toLocaleString('fr-FR')} €</span>
              </div>
            </button>
          </div>
        </div>

        <div className="mt-3 md:hidden relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" placeholder="Rechercher un produit..." className="w-full h-10 pl-9 pr-3 rounded-md border border-gray-300 bg-gray-50 text-sm" readOnly />
        </div>

        <div className="mt-3 flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-md bg-gray-900 hover:bg-black text-white text-sm font-semibold whitespace-nowrap"
            >
              <Menu className="w-4 h-4" />
              Tous les rayons
              <ChevronDown className={`w-4 h-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
                <div className="absolute left-0 top-full mt-2 z-50 w-[min(100vw-2rem,980px)] bg-white border border-gray-200 rounded-xl shadow-2xl p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-100">
                    <div className="font-bold text-gray-900">Tous les rayons</div>
                    <button onClick={() => setMenuOpen(false)} className="p-1.5 rounded hover:bg-gray-100"><X className="w-4 h-4" /></button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {RAYONS.map((rayon) => (
                      <div key={rayon.id} className="min-w-0">
                        <button
                          onClick={() => { setCurrentView('shop'); setMenuOpen(false); window.location.hash = 'catalogue'; }}
                          className="text-left w-full font-semibold text-[#d71920] text-sm mb-2 hover:underline"
                        >
                          {rayon.title}
                        </button>
                        <ul className="space-y-1.5">
                          {rayon.items.map((item) => (
                            <li key={item}>
                              <button
                                onClick={() => { setCurrentView('shop'); setMenuOpen(false); window.location.hash = 'catalogue'; }}
                                className="text-sm text-gray-700 hover:text-[#d71920] hover:underline text-left"
                              >
                                {item}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <div className="flex items-center gap-2 text-gray-600"><Truck className="w-4 h-4 text-[#d71920]" /> Livraison & installation</div>
                    <div className="flex items-center gap-2 text-gray-600"><Store className="w-4 h-4 text-[#d71920]" /> Retrait 1h en magasin</div>
                    <div className="flex items-center gap-2 text-gray-600"><Headphones className="w-4 h-4 text-[#d71920]" /> Service client 7j/7</div>
                    <div className="flex items-center gap-2 text-gray-600"><ShieldCheck className="w-4 h-4 text-[#d71920]" /> Garanties & SAV</div>
                  </div>
                </div>
              </>
            )}
          </div>

          <nav className="flex items-center gap-2 overflow-x-auto pb-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-3 py-2.5 rounded-md text-sm font-medium whitespace-nowrap cursor-pointer border transition-colors ${
                  currentView === item.id
                    ? 'bg-red-50 border-red-200 text-[#d71920]'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <span className="hidden lg:inline-flex items-center px-3 py-2 text-sm font-semibold text-[#d71920] whitespace-nowrap">Bons plans</span>
            <span className="hidden lg:inline-flex items-center px-3 py-2 text-sm text-gray-700 whitespace-nowrap">Services</span>
            <span className="hidden xl:inline-flex items-center px-3 py-2 text-sm text-gray-700 whitespace-nowrap">Marques</span>
          </nav>
        </div>
      </div>
    </header>
  );
};
