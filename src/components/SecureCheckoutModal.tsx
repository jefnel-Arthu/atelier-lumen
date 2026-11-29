import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  CheckCircle2, 
  AlertCircle, 
  Smartphone, 
  ArrowRight,
  ShieldAlert,
  Loader2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ShippingAddress, PaymentDetails } from '../types';

export const SecureCheckoutModal: React.FC = () => {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    cartSubtotal, 
    shippingFee, 
    customer, 
    createOrder 
  } = useStore();

  // Form State
  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: customer.name || 'Alexandre Fontaine',
    email: customer.email || 'ajefnel@gmail.com',
    phone: customer.phone || '+33 6 12 34 56 78',
    street: '18 Rue de Paradis',
    city: 'Paris',
    postalCode: '75010',
    country: 'France'
  });

  const [cardNumber, setCardNumber] = useState('4532 8912 3456 4242');
  const [cardHolder, setCardHolder] = useState('ALEXANDRE FONTAINE');
  const [expiry, setExpiry] = useState('08/28');
  const [cvv, setCvv] = useState('884');
  const [saveCard, setSaveCard] = useState(true);

  // 3D Secure & Processing simulation state
  const [isProcessing, setIsProcessing] = useState(false);
  const [show3DSecureModal, setShow3DSecureModal] = useState(false);
  const [otpCode, setOtpCode] = useState('849201');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isCheckoutOpen) return null;

  const total = cartSubtotal + shippingFee;

  // Detect card brand
  const getCardBrand = (num: string): 'visa' | 'mastercard' | 'amex' | 'cb' => {
    const clean = num.replace(/\s+/g, '');
    if (clean.startsWith('4')) return 'visa';
    if (/^(5[1-5]|2[2-7])/.test(clean)) return 'mastercard';
    if (/^3[47]/.test(clean)) return 'amex';
    return 'cb';
  };

  const cardBrand = getCardBrand(cardNumber);

  // Format Card Number (groups of 4)
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
    setCardNumber(formatted);
  };

  // Format Expiry (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      raw = raw.slice(0, 2) + '/' + raw.slice(2);
    }
    setExpiry(raw);
  };

  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Basic validation
    if (!formData.fullName || !formData.email || !formData.street || !formData.city) {
      setErrorMsg('Veuillez remplir l\'ensemble des informations de livraison obligatoires.');
      return;
    }

    if (cardNumber.replace(/\s/g, '').length < 15) {
      setErrorMsg('Veuillez saisir un numéro de carte bancaire valide.');
      return;
    }

    if (expiry.length < 5) {
      setErrorMsg('Veuillez saisir une date d\'expiration valide (MM/AA).');
      return;
    }

    if (cvv.length < 3) {
      setErrorMsg('Veuillez saisir le cryptogramme visuel (CVV).');
      return;
    }

    // Launch 3D Secure Verification
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShow3DSecureModal(true);
    }, 900);
  };

  const handleConfirm3DSecure = () => {
    setIsProcessing(true);
    setShow3DSecureModal(false);

    // Simulate final bank settlement & tokenization
    setTimeout(() => {
      const paymentDetails: PaymentDetails = {
        cardHolder: cardHolder.toUpperCase(),
        cardNumberMasked: `•••• •••• •••• ${cardNumber.slice(-4)}`,
        cardBrand,
        expiryDate: expiry,
        authCode: `AUTH-3DS-${Math.floor(100000 + Math.random() * 900000)}`,
        timestamp: new Date().toISOString()
      };

      createOrder(formData, paymentDetails);
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div 
        className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-stone-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#d71920] text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                Paiement sécurisé
              </h2>
              <p className="text-xs text-white/90 flex items-center gap-2">
                <span>Carte bancaire</span>
                <span>·</span>
                <span>3D Secure 2.0</span>
                <span>·</span>
                <span>Chiffrement SSL</span>
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCheckoutOpen(false)}
            disabled={isProcessing}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <form onSubmit={handleStartPayment} className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-lg text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Section 1: Coordonnées & Livraison */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs uppercase tracking-wider font-bold text-stone-900">
                1. Livraison & coordonnées
              </h3>
              <span className="text-xs text-gray-500">Livraison à domicile / suivi inclus</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-stone-600 mb-1 font-medium">Nom complet *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-medium">E-mail (pour notifications & suivi) *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-stone-600 mb-1 font-medium">Adresse postale *</label>
                <input
                  type="text"
                  required
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  placeholder="Numéro et nom de rue"
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-medium">Code Postal *</label>
                <input
                  type="text"
                  required
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono"
                />
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-medium">Ville *</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Données de Carte Bancaire */}
          <div className="pt-4 border-t border-stone-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs uppercase tracking-wider font-bold text-stone-900">
                2. Paiement par Carte Bancaire
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-stone-600">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${cardBrand === 'visa' ? 'bg-blue-100 text-blue-900' : cardBrand === 'mastercard' ? 'bg-orange-100 text-orange-900' : 'bg-stone-200 text-stone-800'}`}>
                  {cardBrand.toUpperCase()}
                </span>
                <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Chiffré TLS
                </span>
              </div>
            </div>

            {/* Interactive realistic card mockup preview */}
            <div className="mb-4 bg-gradient-to-r from-stone-900 via-stone-850 to-stone-950 text-white p-5 rounded-xl border border-stone-800 shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-6 -mt-6 w-28 h-28 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-6 bg-amber-400/90 rounded flex items-center justify-center text-[10px] text-stone-950 font-bold tracking-wider">
                    CHIP
                  </div>
                  <CreditCard className="w-5 h-5 text-stone-400" />
                </div>
                <span className="text-xs uppercase tracking-widest font-mono text-amber-300 font-semibold">
                  {cardBrand.toUpperCase()}
                </span>
              </div>

              <div className="font-mono text-base sm:text-lg tracking-[0.2em] mb-4 text-stone-200">
                {cardNumber || '•••• •••• •••• ••••'}
              </div>

              <div className="flex justify-between items-end text-xs">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Titulaire</span>
                  <span className="font-medium tracking-wide uppercase">{cardHolder || 'NOM DU PORTEUR'}</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Expire fin</span>
                  <span className="font-mono">{expiry || 'MM/AA'}</span>
                </div>
              </div>
            </div>

            {/* Credit Card Input Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block text-stone-600 mb-1 font-medium">Numéro de Carte Bancaire *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength={19}
                    placeholder="4532 •••• •••• ••••"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono text-sm tracking-wider"
                  />
                  <div className="absolute right-3 top-2.5 text-stone-400 pointer-events-none">
                    <Lock className="w-4 h-4 text-stone-400" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-stone-600 mb-1 font-medium">Nom figurant sur la carte *</label>
                <input
                  type="text"
                  required
                  placeholder="EX: ALEXANDRE FONTAINE"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900 uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Expiration *</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/AA"
                    maxLength={5}
                    value={expiry}
                    onChange={handleExpiryChange}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono text-center"
                  />
                </div>

                <div>
                  <label className="block text-stone-600 mb-1 font-medium">Cryptogramme (CVV) *</label>
                  <input
                    type="password"
                    required
                    maxLength={4}
                    placeholder="•••"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-stone-900 font-mono text-center tracking-widest"
                  />
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs text-stone-600">
              <input 
                type="checkbox" 
                id="saveCard" 
                checked={saveCard}
                onChange={(e) => setSaveCard(e.target.checked)}
                className="rounded border-stone-300 text-stone-900 focus:ring-stone-900 cursor-pointer"
              />
              <label htmlFor="saveCard" className="cursor-pointer">
                Enregistrer cette carte de manière sécurisée (tokenisation bancaire) pour mes futurs achats
              </label>
            </div>
          </div>

          {/* Section 3: Récapitulatif & Bouton de Validation */}
          <div className="pt-4 border-t border-stone-200">
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 mb-4 space-y-2 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Nombre d'articles ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                <span className="font-mono">{cartSubtotal.toLocaleString('fr-FR')} €</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Frais de livraison</span>
                <span className="font-mono">{shippingFee === 0 ? 'Offerts' : `${shippingFee.toLocaleString('fr-FR')} €`}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>TVA (20% incluse)</span>
                <span className="font-mono">{Math.round(cartSubtotal * 0.2).toLocaleString('fr-FR')} €</span>
              </div>
              <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline text-sm">
                <span className="font-serif font-medium text-stone-900">Montant total débité</span>
                <span className="font-mono text-lg font-bold text-stone-900 tabular-nums">
                  {total.toLocaleString('fr-FR')} €
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 px-6 bg-[#d71920] hover:bg-[#c5161c] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg disabled:opacity-75"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                  <span>Vérification et sécurisation du paiement...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-white" />
                  <span>Payer {total.toLocaleString('fr-FR')} € en toute sécurité</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* 3D Secure 2.0 Simulation Modal */}
        {show3DSecureModal && (
          <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm z-30 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-300 text-center animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <Smartphone className="w-7 h-7" />
              </div>

              <span className="text-[11px] font-bold uppercase tracking-widest text-stone-500 block mb-1">
                Authentification Forte 3D Secure 2.0
              </span>
              <h3 className="font-serif text-lg font-medium text-stone-900 mb-2">
                Confirmation de votre banque
              </h3>

              <p className="text-xs text-stone-600 mb-5 leading-relaxed">
                Pour sécuriser votre achat de <strong>{total.toLocaleString('fr-FR')} €</strong> chez <strong>ÉlectroMarket</strong>, confirmez l'opération avec votre code d'authentification ou via votre application bancaire.
              </p>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 mb-5 text-left text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-stone-500">Marchand :</span>
                  <span className="font-medium">ÉlectroMarket</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Montant débité :</span>
                  <span className="font-mono font-bold">{total.toLocaleString('fr-FR')} €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Carte :</span>
                  <span className="font-mono">•••• {cardNumber.slice(-4)}</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-xs text-stone-600 mb-1.5 font-medium">
                  Code SMS / Clé Digitale reçu :
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="font-mono text-center text-lg tracking-[0.4em] font-bold py-2 px-4 border-2 border-stone-400 rounded-lg w-40 focus:outline-none focus:border-stone-900"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShow3DSecureModal(false)}
                  className="flex-1 py-2.5 px-3 border border-stone-300 text-stone-700 text-xs font-medium rounded-lg hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleConfirm3DSecure}
                  className="flex-1 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Valider le paiement
                </button>
              </div>

              <p className="text-[10px] text-stone-400 mt-4">
                Connexion sécurisée TLS 1.3 avec le serveur d'authentification bancaire.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
