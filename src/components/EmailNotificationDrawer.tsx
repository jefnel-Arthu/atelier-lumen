import React from 'react';
import { X, Mail, CheckCheck, ExternalLink, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { EmailNotification } from '../types';

export const EmailNotificationDrawer: React.FC = () => {
  const { 
    isEmailDrawerOpen, 
    setIsEmailDrawerOpen, 
    notifications, 
    markNotificationAsRead, 
    markAllNotificationsAsRead, 
    previewEmail, 
    setPreviewEmail,
    setActiveTrackingOrderId,
    setCurrentView
  } = useStore();

  if (!isEmailDrawerOpen && !previewEmail) return null;

  const handleOpenEmail = (email: EmailNotification) => {
    markNotificationAsRead(email.id);
    setPreviewEmail(email);
  };

  const handleGoToTracking = (orderId?: string) => {
    if (orderId) {
      setActiveTrackingOrderId(orderId);
      setCurrentView('tracking');
      setPreviewEmail(null);
      setIsEmailDrawerOpen(false);
    }
  };

  return (
    <>
      {/* Notification Drawer List */}
      {isEmailDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-sm flex justify-end">
          <div 
            className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between border-l border-stone-200 animate-in slide-in-from-right duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-5 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-stone-900 text-white flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-base font-medium text-stone-900">
                    Notifications E-mails Automatisées
                  </h2>
                  <p className="text-[11px] text-stone-500">
                    Déclenchées automatiquement à chaque étape de votre commande
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={markAllNotificationsAsRead}
                  className="p-1.5 text-stone-400 hover:text-stone-700 transition-colors"
                  title="Tout marquer comme lu"
                >
                  <CheckCheck className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsEmailDrawerOpen(false)}
                  className="p-1.5 text-stone-400 hover:text-stone-900 rounded-lg hover:bg-stone-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {notifications.length === 0 ? (
                <div className="text-center py-16 text-stone-400">
                  <Mail className="w-10 h-10 mx-auto mb-2 stroke-1" />
                  <p className="text-xs">Aucune notification e-mail pour le moment.</p>
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => handleOpenEmail(notif)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                      notif.isRead 
                        ? 'bg-stone-50/60 border-stone-200 hover:border-stone-300' 
                        : 'bg-amber-50/40 border-amber-200/80 hover:border-amber-300 shadow-xs'
                    }`}
                  >
                    {!notif.isRead && (
                      <span className="absolute top-3.5 right-3.5 w-2 h-2 rounded-full bg-amber-500" />
                    )}

                    <div className="flex items-center gap-2 text-[11px] text-stone-400 mb-1">
                      <span className="font-mono">{notif.timestamp}</span>
                      <span>·</span>
                      <span className="font-medium text-stone-600 truncate max-w-[200px]">
                        À : {notif.toEmail}
                      </span>
                    </div>

                    <h4 className="text-xs font-semibold text-stone-900 mb-1 leading-snug">
                      {notif.subject}
                    </h4>

                    <p className="text-[11px] text-stone-500 line-clamp-2 leading-relaxed">
                      {notif.previewText}
                    </p>

                    <div className="mt-2.5 pt-2 border-t border-stone-200/60 flex items-center justify-between text-[11px] text-stone-600">
                      <span className="hover:text-stone-900 font-medium">Lire l'e-mail complet</span>
                      <ArrowRight className="w-3.5 h-3.5 text-stone-400" />
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer reassurance */}
            <div className="p-4 border-t border-stone-200 bg-stone-50 text-[11px] text-stone-500 text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Système transactionnel SPF / DKIM certifié</span>
            </div>
          </div>
        </div>
      )}

      {/* Full Luxury HTML Email Preview Modal */}
      {previewEmail && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-stone-300 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Top bar */}
            <div className="bg-stone-900 text-white px-5 py-3.5 flex items-center justify-between border-b border-stone-800">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-300" />
                <span className="text-xs font-medium uppercase tracking-wider">
                  Aperçu de l'e-mail officiel reçu par le client
                </span>
              </div>
              <button
                onClick={() => setPreviewEmail(null)}
                className="p-1 text-stone-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Email Meta header */}
            <div className="p-4 bg-stone-50 border-b border-stone-200 text-xs space-y-1">
              <div>
                <span className="text-stone-400 font-medium mr-2">De :</span>
                <span className="text-stone-800 font-medium">ÉlectroMarket &lt;commandes@electromarket.fr&gt;</span>
              </div>
              <div>
                <span className="text-stone-400 font-medium mr-2">À :</span>
                <span className="text-stone-800 font-medium">{previewEmail.toName} &lt;{previewEmail.toEmail}&gt;</span>
              </div>
              <div>
                <span className="text-stone-400 font-medium mr-2">Objet :</span>
                <span className="text-stone-900 font-bold">{previewEmail.subject}</span>
              </div>
              <div>
                <span className="text-stone-400 font-medium mr-2">Date :</span>
                <span className="text-stone-500 font-mono">{previewEmail.timestamp}</span>
              </div>
            </div>

            {/* Email Render Body */}
            <div className="p-6 overflow-y-auto flex-1 bg-stone-100 flex justify-center">
              <div 
                className="w-full max-w-xl bg-white shadow-sm rounded-lg"
                dangerouslySetInnerHTML={{ __html: previewEmail.htmlContent }}
              />
            </div>

            {/* Footer action */}
            {previewEmail.orderId && (
              <div className="p-4 border-t border-stone-200 bg-white flex justify-between items-center text-xs">
                <span className="text-stone-500">
                  Rattaché à la commande : <strong className="text-stone-900 font-mono">{previewEmail.orderId}</strong>
                </span>
                <button
                  onClick={() => handleGoToTracking(previewEmail.orderId)}
                  className="px-4 py-2 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-colors flex items-center gap-1.5"
                >
                  Accéder au Suivi en Direct →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
