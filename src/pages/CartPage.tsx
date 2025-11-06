import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Beauty Collagen 60s',
      price: 24.90,
      quantity: 1,
      image: '/images/IMG_4295.jpeg',
    },
  ]);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'ANALYSE15') {
      setDiscount(0.15);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const shippingThreshold = 50;
  const shippingCost = subtotal >= shippingThreshold ? 0 : 4.90;
  const total = subtotal - discountAmount + shippingCost;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h1 className="text-h2 font-heading font-semibold text-neutral-900 mb-6">
            Votre Panier est Vide
          </h1>
          <p className="text-neutral-600 mb-8">
            Découvrez notre gamme de produits beauté premium
          </p>
          <Link to="/produit/beauty-collagen-60s" className="btn-primary inline-block">
            Découvrir Beauty Collagen
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 lg:px-12">
        <h1 className="text-h2 font-heading font-semibold text-neutral-900 mb-8">
          Votre Panier
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="bg-neutral-100 rounded-lg p-6 flex gap-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-md object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-heading font-semibold text-neutral-900 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-primary-500 font-semibold text-xl mb-4">
                    {item.price.toFixed(2)}€
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-neutral-300 rounded-md">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-3 py-1 hover:bg-neutral-200 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="px-4 py-1 border-x border-neutral-300">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-3 py-1 hover:bg-neutral-200 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-error hover:text-error/80 transition-colors flex items-center gap-1 text-sm"
                    >
                      <Trash2 size={16} />
                      Supprimer
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-semibold text-neutral-900">
                    {(item.price * item.quantity).toFixed(2)}€
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-neutral-100 rounded-lg p-6">
              <h2 className="text-xl font-heading font-semibold text-neutral-900 mb-6">
                Récapitulatif
              </h2>

              {/* Progress Bar */}
              {subtotal < shippingThreshold && (
                <div className="mb-6">
                  <p className="text-sm text-neutral-600 mb-2">
                    Plus que {(shippingThreshold - subtotal).toFixed(2)}€ pour la livraison gratuite
                  </p>
                  <div className="w-full bg-neutral-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all"
                      style={{ width: `${(subtotal / shippingThreshold) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Code Promo
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="ANALYSE15"
                    className="flex-1 px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:border-primary-500"
                  />
                  <button
                    onClick={applyPromoCode}
                    className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors text-sm"
                  >
                    Appliquer
                  </button>
                </div>
                {discount > 0 && (
                  <p className="text-sm text-success mt-2">Code appliqué : -15%</p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Sous-total</span>
                  <span className="font-medium">{subtotal.toFixed(2)}€</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Réduction (-15%)</span>
                    <span>-{discountAmount.toFixed(2)}€</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-neutral-600">Livraison</span>
                  <span className="font-medium">
                    {shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)}€`}
                  </span>
                </div>
                <div className="border-t border-neutral-300 pt-3 flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-primary-500">{total.toFixed(2)}€</span>
                </div>
              </div>

              <a
                href="https://www.amazon.fr/dp/B0FM4F1B4R"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center flex items-center justify-center gap-2"
              >
                Procéder au Paiement
                <ArrowRight size={20} />
              </a>

              <p className="text-xs text-neutral-600 text-center mt-4">
                Paiement sécurisé · Livraison 24-48h · Satisfaction garantie
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
