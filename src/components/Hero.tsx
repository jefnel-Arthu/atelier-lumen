import React from 'react';
import { Truck, ShieldCheck, Store, ArrowRight, Percent, CreditCard, Wrench, Clock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Hero: React.FC = () => {
  const { setCurrentView } = useStore();

  return (
    <section className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#111827] text-white relative min-h-[280px] sm:min-h-[340px] border border-gray-800">
            <img
              src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80"
              alt="Cuisine équipée et électroménager"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-transparent" />
            <div className="relative h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#d71920] text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">
                  <Percent className="w-3.5 h-3.5" />
                  Bons plans du moment
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight max-w-2xl">
                  Électroménager, TV, informatique & smartphones : équipez-vous au meilleur prix
                </h1>
                <p className="mt-3 text-sm sm:text-base text-gray-100/90 max-w-xl">
                  Découvrez nos offres sur les grandes marques, avec livraison à domicile, retrait 1h en magasin, paiement sécurisé et suivi de commande en temps réel.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#catalogue" className="inline-flex items-center gap-2 bg-[#d71920] hover:bg-[#c5161c] text-white px-5 py-3 rounded-md font-semibold text-sm cursor-pointer shadow-sm">
                  Voir toutes les offres
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button onClick={() => setCurrentView('tracking')} className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/25 text-white px-5 py-3 rounded-md font-semibold text-sm cursor-pointer backdrop-blur">
                  Suivre ma commande
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <a href="#catalogue" className="rounded-xl overflow-hidden bg-white border border-gray-200 hover:border-red-200 transition-colors group">
              <div className="relative h-28">
                <img src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80" alt="TV et son" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-2 left-3 text-white">
                  <div className="text-xs font-semibold bg-[#d71920] inline-block px-2 py-0.5 rounded mb-1">Jusqu'à -20%</div>
                  <div className="font-bold">TV, son & home cinéma</div>
                </div>
              </div>
            </a>
            <a href="#catalogue" className="rounded-xl overflow-hidden bg-white border border-gray-200 hover:border-red-200 transition-colors group">
              <div className="relative h-28">
                <img src="https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=900&q=80" alt="Gros électroménager" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <div className="absolute bottom-2 left-3 text-white">
                  <div className="text-xs font-semibold bg-white/90 text-gray-900 inline-block px-2 py-0.5 rounded mb-1">Livraison & installation</div>
                  <div className="font-bold">Gros électroménager</div>
                </div>
              </div>
            </a>
            <div className="hidden lg:flex rounded-xl bg-gradient-to-r from-red-50 to-white border border-red-100 p-4 items-center justify-between">
              <div>
                <div className="text-sm font-bold text-gray-900">Retrait 1h en magasin</div>
                <div className="text-xs text-gray-600 mt-0.5">Commandez en ligne, récupérez près de chez vous</div>
              </div>
              <Store className="w-8 h-8 text-[#d71920]" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><Truck className="w-5 h-5" /></div>
            <div>
              <div className="font-semibold text-gray-900 text-sm">Livraison rapide</div>
              <div className="text-xs text-gray-600 mt-0.5">À domicile, en relais ou sur RDV selon les produits.</div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><Store className="w-5 h-5" /></div>
            <div>
              <div className="font-semibold text-gray-900 text-sm">Retrait en magasin</div>
              <div className="text-xs text-gray-600 mt-0.5">Retrait gratuit dès 1h sur les produits éligibles.</div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><CreditCard className="w-5 h-5" /></div>
            <div>
              <div className="font-semibold text-gray-900 text-sm">Paiement en plusieurs fois</div>
              <div className="text-xs text-gray-600 mt-0.5">Solutions de financement selon éligibilité.</div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-[#d71920] flex items-center justify-center shrink-0"><Wrench className="w-5 h-5" /></div>
            <div>
              <div className="font-semibold text-gray-900 text-sm">Services & SAV</div>
              <div className="text-xs text-gray-600 mt-0.5">Installation, garanties et réparation pour vous accompagner.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
