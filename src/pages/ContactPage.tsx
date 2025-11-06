import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Check, Loader, Send } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [honeypot, setHoneypot] = useState(''); // Protection anti-spam
  const [formLoadTime] = useState(Date.now()); // Protection anti-spam temporelle
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Protection anti-spam : vérifier le honeypot
      if (honeypot) {
        console.warn('Spam détecté : honeypot rempli');
        // Simuler un succès pour ne pas alerter le bot
        await new Promise(resolve => setTimeout(resolve, 2000));
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 5000);
        return;
      }

      // Protection anti-spam : vérifier le temps de remplissage (minimum 3 secondes)
      const timeTaken = Date.now() - formLoadTime;
      if (timeTaken < 3000) {
        console.warn('Spam détecté : soumission trop rapide');
        throw new Error('Veuillez prendre le temps de remplir le formulaire');
      }

      // Envoyer le message via Edge Function Supabase
      const response = await fetch('https://abeylsffqtrghdnbiwwp.supabase.co/functions/v1/send-contact-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'Contact depuis le site Bionomia',
          message: formData.message,
          timestamp: Date.now(),
          userAgent: navigator.userAgent
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Erreur lors de l\'envoi');
      }

      const data = await response.json();
      
      if (data.data?.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        // Réinitialiser le statut après 5 secondes
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        throw new Error('Erreur lors de l\'envoi du message');
      }
    } catch (error) {
      console.error('Erreur envoi:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 pt-24">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-neutral-900 mb-4">
            Contactez-nous
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Notre équipe est là pour vous accompagner dans votre voyage vers une beauté naturelle. 
            N'hésitez pas à nous faire part de vos questions ou commentaires.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-heading font-semibold text-neutral-900 mb-6">
                Parlons de votre beauté
              </h2>
              <p className="text-neutral-600 mb-8">
                Chez Bionomia, nous croyons que chaque personne mérite des soins personnalisés. 
                Que vous ayez des questions sur nos produits, besoin de conseils ou simplement 
                envie de partager votre expérience, nous sommes là pour vous.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">Email</h3>
                  <p className="text-neutral-600">contact@bionomia.fr</p>
                  <p className="text-sm text-neutral-500">Réponse sous 24h en moyenne</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">Horaires d'ouverture</h3>
                  <p className="text-neutral-600">Lundi - Vendredi: 9h - 18h</p>
                  <p className="text-neutral-600">Samedi: 9h - 16h</p>
                  <p className="text-sm text-neutral-500">Nous répondons également par email en dehors de ces horaires</p>
                </div>
              </div>
            </div>

            <div className="bg-primary-50 p-6 rounded-xl border border-primary-100">
              <h3 className="font-semibold text-primary-900 mb-2">
                💡 Conseils personnalisés
              </h3>
              <p className="text-primary-800 text-sm">
                Besoin de conseils adaptés à votre peau ? Essayez notre{' '}
                <a href="/analyse-ia" className="underline hover:no-underline font-medium">
                  analyse beauté IA
                </a>{' '}
                pour des recommandations sur mesure.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-neutral-200">
            <h2 className="text-2xl font-heading font-semibold text-neutral-900 mb-6">
              Envoyez-nous un message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-neutral-700 mb-2">
                  Sujet
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="Question sur les produits">Question sur les produits</option>
                  <option value="Conseils beauté">Conseils beauté</option>
                  <option value="Commande et livraison">Commande et livraison</option>
                  <option value="Retour et échange">Retour et échange</option>
                  <option value="Partenariat">Partenariat</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Décrivez-nous comment nous pouvons vous aider..."
                />
              </div>

              {/* Champ honeypot - invisible pour les humains, visible pour les bots */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary py-4 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader size={20} className="animate-spin" />
                    Envoi en cours...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Send size={20} />
                    Envoyer le message
                  </span>
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <p className="text-green-800 text-sm">
                    Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais à l'adresse {formData.email || 'indiquée'}.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 text-sm">
                    Une erreur s'est produite lors de l'envoi. Veuillez réessayer ou nous contacter directement à contact@bionomia.fr
                  </p>
                </div>
              )}
            </form>

            <div className="mt-6 pt-6 border-t border-neutral-200">
              <p className="text-sm text-neutral-500">
                * Champs obligatoires. Vos données sont traitées en toute confidentialité 
                conformément à notre politique de confidentialité.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;