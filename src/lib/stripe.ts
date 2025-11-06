import { loadStripe, Stripe } from '@stripe/stripe-js';

/**
 * Configuration Stripe pour Bionomia
 * 
 * IMPORTANT: Remplacer 'pk_test_...' par votre vraie clé publishable Stripe
 * - Mode TEST: pk_test_... (pour développement)
 * - Mode LIVE: pk_live_... (pour production)
 * 
 * Obtenir vos clés: https://dashboard.stripe.com/apikeys
 */
const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_PLACEHOLDER';

let stripePromise: Promise<Stripe | null> | null = null;

/**
 * Obtient l'instance Stripe (singleton)
 */
export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);
  }
  return stripePromise;
};

/**
 * Formate le montant pour Stripe (cents)
 * @param amount Montant en euros (ex: 24.90)
 * @returns Montant en cents (ex: 2490)
 */
export const formatAmountForStripe = (amount: number): number => {
  return Math.round(amount * 100);
};

/**
 * Formate le montant pour affichage
 * @param amount Montant en cents (ex: 2490)
 * @returns Montant formaté (ex: "24,90 €")
 */
export const formatAmountForDisplay = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount / 100);
};
