import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Check, Loader } from 'lucide-react';
import { supabase } from '../../lib/supabase';

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      setNewsletterStatus('error');
      setErrorMessage('Email invalide');
      setTimeout(() => {
        setNewsletterStatus('idle');
        setErrorMessage('');
      }, 3000);
      return;
    }

    setNewsletterStatus('loading');
    setErrorMessage('');

    try {
      const { data, error } = await supabase.functions.invoke('subscribe-newsletter', {
        body: { email: newsletterEmail }
      });

      if (error) {
        throw new Error(error.message || 'Erreur lors de l\'inscription');
      }

      // Vérifier si la réponse contient une erreur
      if (data?.error) {
        throw new Error(data.error.message || 'Erreur lors de l\'inscription');
      }

      setNewsletterStatus('success');
      setNewsletterEmail('');
      setTimeout(() => setNewsletterStatus('idle'), 5000);
    } catch (err: any) {
      console.error('Erreur newsletter:', err);
      setNewsletterStatus('error');
      setErrorMessage(err.message || 'Une erreur est survenue');
      setTimeout(() => {
        setNewsletterStatus('idle');
        setErrorMessage('');
      }, 5000);
    }
  };

  return (
    <footer className="bg-neutral-900 text-neutral-100 pt-16 pb-8">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: À Propos */}
          <div>
            <h3 className="text-xl font-heading font-semibold text-primary-500 mb-4">
              BIONOMIA
            </h3>
            <p className="text-sm text-neutral-500 mb-4 leading-relaxed">
              Là où l'Océan rencontre la Beauté. Collagène marin premium pour révéler votre éclat naturel.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/bionomia.bio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-secondary-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/bionomia.bio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 hover:text-secondary-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <Link
                to="/contact"
                className="text-neutral-500 hover:text-secondary-500 transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </Link>
            </div>
          </div>

          {/* Column 2: Produits */}
          <div>
            <h4 className="text-base font-body font-semibold mb-4">Produits</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/produit/beauty-collagen-60s"
                  className="text-sm text-neutral-500 hover:text-secondary-500 transition-colors"
                >
                  Beauty Collagen 60s
                </Link>
              </li>
              <li>
                <Link
                  to="/analyse-ia"
                  className="text-sm text-neutral-500 hover:text-secondary-500 transition-colors"
                >
                  Analyse Beauté IA
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact et Légal */}
          <div>
            <h4 className="text-base font-body font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-sm text-neutral-500 hover:text-secondary-500 transition-colors">
                  Nous Contacter
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-sm text-neutral-500 hover:text-secondary-500 transition-colors">
                  À Propos
                </Link>
              </li>
            </ul>
            <h4 className="text-base font-body font-semibold mb-4 mt-6">Légal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-neutral-500 hover:text-secondary-500 transition-colors">
                  Mentions Légales
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-500 hover:text-secondary-500 transition-colors">
                  Politique de Confidentialité
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-neutral-500 hover:text-secondary-500 transition-colors">
                  CGV
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-base font-body font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-neutral-500 mb-4">
              Recevez nos conseils beauté et offres exclusives.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Votre email"
                disabled={newsletterStatus === 'success' || newsletterStatus === 'loading'}
                className="px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-sm text-sm focus:outline-none focus:border-secondary-500 transition-colors disabled:opacity-50"
              />
              <button 
                type="submit" 
                disabled={newsletterStatus === 'success' || newsletterStatus === 'loading'}
                className="btn-secondary text-xs py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {newsletterStatus === 'loading' ? (
                  <span className="flex items-center justify-center gap-1">
                    <Loader size={14} className="animate-spin" />
                    Inscription...
                  </span>
                ) : newsletterStatus === 'success' ? (
                  <span className="flex items-center justify-center gap-1">
                    <Check size={14} />
                    Inscrit !
                  </span>
                ) : (
                  'S\'abonner'
                )}
              </button>
              {newsletterStatus === 'error' && errorMessage && (
                <p className="text-xs text-error">{errorMessage}</p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 pt-8 text-center">
          <p className="text-xs text-neutral-500">
            © 2025 Bionomia. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
