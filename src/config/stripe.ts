/**
 * Configuration Stripe pour Bionomia
 * 
 * IMPORTANT : Remplacer la clé publique Stripe ci-dessous par votre vraie clé
 * 
 * 1. Créer compte Stripe : https://dashboard.stripe.com/register
 * 2. Activer mode test
 * 3. Obtenir clés API : https://dashboard.stripe.com/test/apikeys
 *    - Clé publique (pk_test_...) : À utiliser ici
 *    - Clé secrète (sk_test_...) : À configurer dans Supabase Dashboard → Edge Functions → Secrets
 * 
 * Mode test : Utilisez carte 4242 4242 4242 4242 pour tester
 */

// REMPLACER PAR VOTRE CLÉ PUBLIQUE STRIPE (commence par pk_test_ ou pk_live_)
export const STRIPE_PUBLIC_KEY = 'pk_test_VOTRE_CLE_PUBLIQUE_ICI';

// Note : Si la clé n'est pas configurée, le checkout affichera un message d'erreur approprié
export const isStripeConfigured = () => {
  return STRIPE_PUBLIC_KEY && !STRIPE_PUBLIC_KEY.includes('VOTRE_CLE');
};
