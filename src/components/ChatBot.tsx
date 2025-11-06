import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const welcomeMessage: Message = {
    id: 'welcome',
    role: 'assistant',
    content: 'Bonjour ! Je suis l\'assistante beauté Bionomia. Comment puis-je vous aider aujourd\'hui ? Vous avez des questions sur notre collagène marin, vous souhaitez faire une analyse beauté IA gratuite, ou besoin de conseils personnalisés ?',
    timestamp: new Date()
  };

  useEffect(() => {
    if (messages.length === 0 && isOpen) {
      setMessages([welcomeMessage]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Appel à l'API chatbot (simulation ou vraie API)
      const response = await getAIResponse(userMessage.content, messages);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Désolée, je rencontre un problème technique. Pouvez-vous reformuler votre question ?',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const getAIResponse = async (userQuery: string, history: Message[]): Promise<string> => {
    // Mots-clés pour réponses intelligentes
    const query = userQuery.toLowerCase();
    
    // Questions sur l'analyse IA
    if (query.includes('analyse') || query.includes('analyser') || query.includes('peau')) {
      return `Excellente idée ! Notre analyse beauté IA gratuite vous donne :

✨ Score personnalisé sur 5 critères (hydratation, fermeté, éclat, texture, rides)
✨ Recommandations professionnelles sur-mesure
✨ Routine beauté adaptée à votre profil
✨ 2 analyses gratuites par jour

[Faire mon analyse gratuite](/analyse-ia)

Voulez-vous que je vous explique comment ça fonctionne ?`;
    }

    // Questions sur le produit
    if (query.includes('collagène') || query.includes('produit') || query.includes('beauty collagen')) {
      return `Notre Beauty Collagen 60s est unique :

🧬 **900mg Collagène Marin Type I** - Absorption supérieure
💎 **100mg Vitamine C** - Booste production naturelle
💧 **100mg Acide Hyaluronique** - Hydratation x1000
🌿 **Capsule 100% Végétale** - Zéro gélatine animale

**Prix** : 24,90€ (cure 30 jours) soit 0,83€/jour
**Résultats** : Visibles dès 4 semaines

[Découvrir le produit](/produit/beauty-collagen-60s)

Vous avez des questions spécifiques ?`;
    }

    // Questions sur les résultats
    if (query.includes('résultat') || query.includes('combien de temps') || query.includes('efficace')) {
      return `Timeline des résultats Beauty Collagen :

📅 **Semaine 1-2** : Hydratation interne améliore, peau repulpée
📅 **Semaine 3-4** : Teint lumineux, premiers signes de fermeté
📅 **Semaine 5-8** : Rides visiblement atténuées, peau rebondie
📅 **Semaine 9-12** : Résultats optimaux et durables

La constance est clé ! Je recommande une cure minimum 8-12 semaines.

Souhaitez-vous commander ou faire votre analyse beauté d'abord ?`;
    }

    // Questions sur prix/commande
    if (query.includes('prix') || query.includes('acheter') || query.includes('commander')) {
      return `**Prix Beauty Collagen 60s :**

~~29,90€~~ → **24,90€** (-17%)
Soit **0,83€/jour** pour 30 jours de beauté naturelle

✅ Livraison gratuite 24-48h
✅ Paiement sécurisé
✅ Satisfait ou échange

**Code promo nouveaux clients** : BIENVENUE15 (-15% supplémentaire)

[Commander maintenant](/produit/beauty-collagen-60s)

Besoin d'aide pour valider votre commande ?`;
    }

    // Questions composition/vegan
    if (query.includes('vegan') || query.includes('végétarien') || query.includes('composition') || query.includes('ingrédient')) {
      return `**Composition ultra-pure Beauty Collagen :**

✅ **Capsule 100% végétale** (HPMC)
⚠️ **Collagène marin** (poissons sauvages MSC)

Convient aux **pescetariens** mais pas 100% vegan

**Certifications** :
- GMP & ISO 22000
- MSC (pêche durable)
- Halal
- Cruelty-Free (zéro test animal)

**ZÉRO additif** : pas de stéarate magnésium, dioxyde titane, colorant

Questions sur les allergènes ?`;
    }

    // Questions effets secondaires
    if (query.includes('effet secondaire') || query.includes('danger') || query.includes('contre-indication')) {
      return `**Sécurité & Contre-indications :**

✅ Produit sûr, ingrédients naturels
⚠️ **Allergie poissons** : ne pas consommer
⚠️ **Grossesse/allaitement** : consulter médecin

**Pas d'effets secondaires** connus pour personnes sans allergie

**Dosage recommandé** : 2 capsules/jour avec eau

Si doute, consultez votre médecin avant toute supplémentation.

Autres questions ?`;
    }

    // Questions retour/garantie
    if (query.includes('retour') || query.includes('retour') || query.includes('garantie')) {
      return `**Garantie de satisfaction :**

✅ Testez Beauty Collagen pendant 2 mois
✅ Si non satisfaite, retournez-le (même entamé)
✅ Échange intégral, sans questions

**Pourquoi cette garantie ?**
Parce que les vrais résultats collagène apparaissent à 8-12 semaines. On vous laisse le temps de voir la différence !

Prête à essayer sans risque ? [Commander](/produit/beauty-collagen-60s)`;
    }

    // Réponse générique intelligente
    return `Je peux vous aider sur :

💬 **Analyse Beauté IA Gratuite** - Découvrez votre profil peau
🧬 **Beauty Collagen** - Composition, bénéfices, prix
⏱️ **Résultats attendus** - Timeline 12 semaines
📦 **Commande & livraison** - Process d'achat
✅ **Satisfaction garantie** - Retour & échange

Quelle information vous intéresse ?`;
  };

  const quickActions = [
    { label: 'Analyse IA gratuite', link: '/analyse-ia' },
    { label: 'Voir le produit', link: '/produit/beauty-collagen-60s' },
    { label: 'Résultats attendus' },
    { label: 'Prix & promo' }
  ];

  return (
    <>
      {/* Bouton flottant */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 group"
          aria-label="Ouvrir le chat"
        >
          <MessageCircle size={28} className="group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-secondary-500 rounded-full animate-pulse"></span>
        </button>
      )}

      {/* Fenêtre de chat */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-md h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-neutral-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Assistante Bionomia</h3>
                <p className="text-xs text-white/80">En ligne</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded-full p-2 transition-colors"
              aria-label="Fermer le chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.role === 'user' ? 'bg-primary-500' : 'bg-secondary-500'
                }`}>
                  {message.role === 'user' ? (
                    <User size={18} className="text-white" />
                  ) : (
                    <Bot size={18} className="text-white" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-neutral-900 border border-neutral-200'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.role === 'user' ? 'text-white/70' : 'text-neutral-400'
                  }`}>
                    {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary-500 flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div className="bg-white rounded-2xl px-4 py-3 border border-neutral-200">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Actions rapides */}
          {messages.length === 1 && (
            <div className="p-4 bg-white border-t border-neutral-200">
              <p className="text-xs text-neutral-600 mb-2">Actions rapides :</p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, index) => (
                  action.link ? (
                    <Link
                      key={index}
                      to={action.link}
                      className="text-xs bg-primary-50 text-primary-600 px-3 py-1.5 rounded-full hover:bg-primary-100 transition-colors"
                    >
                      {action.label}
                    </Link>
                  ) : (
                    <button
                      key={index}
                      onClick={() => setInputValue(action.label)}
                      className="text-xs bg-primary-50 text-primary-600 px-3 py-1.5 rounded-full hover:bg-primary-100 transition-colors"
                    >
                      {action.label}
                    </button>
                  )
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-neutral-200">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Posez votre question..."
                className="flex-1 px-4 py-3 rounded-full border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="bg-primary-500 hover:bg-primary-600 disabled:bg-neutral-300 text-white rounded-full p-3 transition-colors flex-shrink-0"
                aria-label="Envoyer"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;
