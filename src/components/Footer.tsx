import React from 'react';
import { ShieldCheck, Truck, RotateCcw, CreditCard, Store } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { setCurrentView } = useStore();

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 mt-8">
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-red-400 shrink-0" />
            <div>
              <div className="font-semibold text-white">Livraison rapide</div>
              <div className="text-xs text-gray-400">Domicile, relais & suivi en direct</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Store className="w-5 h-5 text-red-400 shrink-0" />
            <div>
              <div className="font-semibold text-white">Retrait magasin</div>
              <div className="text-xs text-gray-400">Disponible sous 1h selon stock</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-red-400 shrink-0" />
            <div>
              <div className="font-semibold text-white">Paiement sécurisé</div>
              <div className="text-xs text-gray-400">CB, Visa, Mastercard, 3D Secure</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RotateCcw className="w-5 h-5 text-red-400 shrink-0" />
            <div>
              <div className="font-semibold text-white">Retours facilités</div>
              <div className="text-xs text-gray-400">En magasin ou selon conditions</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-md bg-[#d71920] text-white font-extrabold flex items-center justify-center">E</div>
              <span className="text-xl font-extrabold text-white">ÉlectroMarket</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Votre destination pour l’électroménager, la TV, l’informatique, les smartphones et la maison. Retrouvez nos offres, conseils et services en ligne et en magasin.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
              <CreditCard className="w-4 h-4" />
              Paiement en plusieurs fois disponible selon éligibilité
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-white mb-3">Univers produits</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Gros électroménager</li>
              <li>TV, image & son</li>
              <li>Informatique</li>
              <li>Smartphones</li>
              <li>Petit électroménager</li>
              <li>Cuisine & maison</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-white mb-3">Services & aide</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button onClick={() => setCurrentView('tracking')} className="hover:text-white cursor-pointer">Suivi de commande</button>
              </li>
              <li>
                <button onClick={() => setCurrentView('customer')} className="hover:text-white cursor-pointer">Mon compte</button>
              </li>
              <li>Livraison & retrait</li>
              <li>Garanties & SAV</li>
              <li>Retours et remboursements</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-white mb-3">Accès</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button onClick={() => setCurrentView('shop')} className="hover:text-white cursor-pointer">Accueil & catalogue</button>
              </li>
              <li>
                <button onClick={() => setCurrentView('admin')} className="hover:text-white cursor-pointer text-red-300 font-medium">Espace pro / gestion</button>
              </li>
              <li>Magasin Paris République</li>
              <li>Contact service client</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-3">
          <div>&copy; {new Date().getFullYear()} ÉlectroMarket. Tous droits réservés.</div>
          <div className="flex gap-3 flex-wrap justify-center">
            <span>CGV</span><span>•</span><span>Confidentialité</span><span>•</span><span>Mentions légales</span><span>•</span><span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
