import { useState, useEffect } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { Shield, Lock, CreditCard, ShoppingBag, Loader2 } from 'lucide-react';
import { getStripe, formatAmountForStripe } from '../lib/stripe';
import { useCart } from '../context/CartContext';
import CheckoutForm from '../components/checkout/CheckoutForm';

const SUPABASE_URL = 'https://abeylsffqtrghdnbiwwp.supabase.co';

const CheckoutPage = () => {
  const { items, total } = useCart();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState({
    name: '',
    address: '',
    city: '',
    postal_code: '',
    country: 'FR'
  });

  useEffect(() => {
    // Rediriger si panier vide
    if (items.length === 0) {
      setLoading(false);
      return;
    }

    createPaymentIntent();
  }, [items]);

  const createPaymentIntent = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/create-payment-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: total,
          cartItems: items.map(item => ({
            product_id: item.product_id,
            product_name: item.product_name,
            quantity: item.quantity,
            price: item.price,
            product_image_url: item.product_image_url || null
          })),
          customerEmail: email || 'client@bionomia.bio',
          shippingAddress: shippingAddress,
          billingAddress: shippingAddress
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Erreur lors de la création du paiement');
      }

      const data = await response.json();
      setClientSecret(data.data.clientSecret);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(message);
      console.error('Erreur Payment Intent:', err);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
          <h2 className="text-2xl font-heading font-semibold text-neutral-900 mb-2">
            Votre panier est vide
          </h2>
          <p className="text-neutral-600 mb-6">
            Ajoutez des produits à votre panier pour continuer
          </p>
          <a href="/produit" className="btn-primary">
            Découvrir nos produits
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-neutral-50">
      <div className="container mx-auto px-6 lg:px-12">
        <h1 className="text-h2 font-heading font-semibold text-neutral-900 mb-2 text-center">
          Finalisation de Commande
        </h1>
        <p className="text-neutral-600 mb-8 text-center">
          Paiement 100% sécurisé avec Stripe
        </p>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Informations de livraison */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-card p-6">
              <h2 className="text-xl font-heading font-semibold text-neutral-900 mb-4">
                Informations de livraison
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="votre@email.fr"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.name}
                    onChange={(e) => setShippingAddress({...shippingAddress, name: e.target.value})}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Jean Dupont"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">
                    Adresse
                  </label>
                  <input
                    type="text"
                    value={shippingAddress.address}
                    onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="123 Rue de la Paix"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      Code postal
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.postal_code}
                      onChange={(e) => setShippingAddress({...shippingAddress, postal_code: e.target.value})}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="75001"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">
                      Ville
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Paris"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Badges de confiance */}
            <div className="flex flex-wrap justify-center gap-4 py-4">
              <div className="flex items-center gap-2 text-sm text-neutral-600">
                <Shield className="text-success" size={18} />
                <span>Paiement Sécurisé</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-600">
                <Lock className="text-success" size={18} />
                <span>SSL Crypté</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-600">
                <CreditCard className="text-success" size={18} />
                <span>Stripe Protected</span>
              </div>
            </div>
          </div>

          {/* Récapitulatif & Paiement */}
          <div className="space-y-6">
            {/* Récapitulatif commande */}
            <div className="bg-white rounded-lg shadow-card p-6">
              <h2 className="text-xl font-heading font-semibold text-neutral-900 mb-4">
                Récapitulatif
              </h2>

              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.product_id} className="flex justify-between text-sm">
                    <span className="text-neutral-700">
                      {item.product_name} × {item.quantity}
                    </span>
                    <span className="font-medium text-neutral-900">
                      {(item.price * item.quantity).toFixed(2)} €
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-neutral-200 pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-700">Sous-total</span>
                  <span className="text-neutral-900">{total.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-700">Livraison</span>
                  <span className="font-medium text-success">Gratuite</span>
                </div>
                <div className="border-t border-neutral-200 pt-3 flex justify-between">
                  <span className="font-semibold text-lg">Total</span>
                  <span className="font-bold text-2xl text-primary-500">
                    {total.toFixed(2)} €
                  </span>
                </div>
              </div>
            </div>

            {/* Formulaire de paiement Stripe */}
            <div className="bg-white rounded-lg shadow-card p-6">
              <h2 className="text-xl font-heading font-semibold text-neutral-900 mb-4">
                Paiement
              </h2>

              {loading && (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="animate-spin text-primary-500" size={32} />
                </div>
              )}

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm mb-4">
                  {error}
                </div>
              )}

              {!loading && !error && clientSecret && (
                <Elements stripe={getStripe()} options={{ clientSecret }}>
                  <CheckoutForm
                    amount={total}
                    onSuccess={() => {
                      window.location.href = '/commande-confirmee';
                    }}
                    onError={(err) => setError(err)}
                  />
                </Elements>
              )}

              {!loading && !clientSecret && !error && (
                <button
                  onClick={createPaymentIntent}
                  className="btn-primary w-full py-3"
                >
                  Initialiser le paiement
                </button>
              )}
            </div>

            {/* Garanties */}
            <div className="bg-neutral-100 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 text-center text-xs">
                <div>
                  <div className="font-semibold text-neutral-900 mb-1">Livraison Rapide</div>
                  <div className="text-neutral-600">24-48h en France</div>
                </div>
                <div>
                  <div className="font-semibold text-neutral-900 mb-1">Satisfaction garantie</div>
                  <div className="text-neutral-600">60 jours garantis</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
