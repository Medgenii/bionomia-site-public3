import { useEffect } from 'react';
import { Check, Package, Mail, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const OrderConfirmationPage = () => {
  const { clearCart } = useCart();

  useEffect(() => {
    // Vider le panier après confirmation
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen pt-24 pb-16 bg-neutral-50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-2xl mx-auto">
          {/* Succès Animation */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Check className="text-white" size={40} strokeWidth={3} />
            </div>
            
            <h1 className="text-h2 font-heading font-semibold text-neutral-900 mb-3">
              Commande Confirmée !
            </h1>
            <p className="text-lg text-neutral-600">
              Merci pour votre confiance. Votre commande a été traitée avec succès.
            </p>
          </div>

          {/* Informations commande */}
          <div className="bg-white rounded-lg shadow-card p-8 mb-6">
            <div className="space-y-6">
              <div className="flex items-start gap-4 pb-6 border-b border-neutral-200">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Package className="text-primary-500" size={24} />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-neutral-900 mb-1">
                    Préparation de votre commande
                  </h2>
                  <p className="text-sm text-neutral-600">
                    Votre Beauty Collagen 60s sera expédié dans les prochaines 24 heures.
                    Livraison estimée : 2-3 jours ouvrés.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pb-6 border-b border-neutral-200">
                <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-accent-500" size={24} />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-neutral-900 mb-1">
                    Email de confirmation envoyé
                  </h2>
                  <p className="text-sm text-neutral-600">
                    Vous allez recevoir un email avec tous les détails de votre commande
                    et le numéro de suivi dès l'expédition.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="text-success" size={24} />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-neutral-900 mb-1">
                    Paiement sécurisé
                  </h2>
                  <p className="text-sm text-neutral-600">
                    Votre transaction a été traitée en toute sécurité via Stripe.
                    Aucune information bancaire n'est stockée sur nos serveurs.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Prochaines étapes */}
          <div className="bg-gradient-violet-gold text-white rounded-lg p-6 mb-6">
            <h2 className="font-heading font-semibold text-xl mb-3">
              Commencez votre cure dès réception
            </h2>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-accent-300 mt-0.5">•</span>
                <span>Prenez 2 capsules par jour avec un grand verre d'eau</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent-300 mt-0.5">•</span>
                <span>Cure recommandée : minimum 3 mois pour des résultats optimaux</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent-300 mt-0.5">•</span>
                <span>Premiers résultats visibles dès 4-6 semaines</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-secondary text-center">
              Retour à l'accueil
            </Link>
            <Link to="/produit" className="btn-primary text-center">
              Renouveler ma cure
            </Link>
          </div>

          {/* Garantie */}
          <div className="mt-8 text-center">
            <p className="text-sm text-neutral-600">
              <span className="font-semibold text-neutral-900">Satisfaction garantie</span>
              <br />
              Si vous n'êtes pas satisfait, contactez-nous pour un échange intégral.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
