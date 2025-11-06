import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const ChatbotBubble = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Bonjour ! Je suis votre assistant Bionomia. Comment puis-je vous aider aujourd\'hui ?',
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const quickReplies = [
    'Quelle est la composition du Beauty Collagen ?',
    'Combien de temps pour voir les résultats ?',
    'Le produit est-il vegan ?',
    'Analyse beauté gratuite',
  ];

  const handleSend = () => {
    if (!inputValue.trim()) return;

    setMessages([...messages, { type: 'user', text: inputValue }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: 'bot',
          text: 'Je vous remercie pour votre question ! Notre équipe reviendra vers vous rapidement. En attendant, je vous invite à découvrir notre analyse beauté IA gratuite.',
        },
      ]);
    }, 1000);

    setInputValue('');
  };

  const handleQuickReply = (reply: string) => {
    setMessages([...messages, { type: 'user', text: reply }]);

    setTimeout(() => {
      let response = '';
      if (reply.includes('composition')) {
        response =
          'Beauty Collagen 60s contient 900mg de Collagène Marin Type I, 100mg de Vitamine C et 100mg d\'Acide Hyaluronique. Formule pure, sans additifs.';
      } else if (reply.includes('résultats')) {
        response =
          'Les premiers résultats apparaissent généralement après 3-4 semaines : hydratation améliorée, éclat visible. Les effets optimaux se manifestent après 8-12 semaines.';
      } else if (reply.includes('vegan')) {
        response =
          'La capsule est 100% végétale (HPMC), mais le collagène marin provient de poissons sauvages MSC. Le produit est certifié Halal et Cruelty-Free.';
      } else if (reply.includes('Analyse')) {
        response =
          'Excellent choix ! Notre analyse beauté IA évalue votre peau en 60 secondes : hydratation, rides, éclat, fermeté. Totalement gratuite et confidentielle (RGPD).';
      }

      setMessages((prev) => [...prev, { type: 'bot', text: response }]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Bubble */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-violet-gold rounded-full shadow-modal flex items-center justify-center text-white hover:scale-110 transition-all duration-fast"
          aria-label="Ouvrir le chatbot"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-neutral-50 rounded-lg shadow-modal flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-violet-gold text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-heading font-semibold text-lg">Assistant Bionomia</h3>
              <p className="text-xs opacity-90">En ligne</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    msg.type === 'user'
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-200 text-neutral-900'
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Quick Replies */}
            {messages.length <= 1 && (
              <div className="space-y-2">
                <p className="text-xs text-neutral-500 text-center">Questions rapides :</p>
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickReply(reply)}
                    className="w-full p-2 text-left text-sm bg-neutral-100 hover:bg-neutral-200 rounded-md transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Votre message..."
                className="flex-1 px-3 py-2 border border-neutral-300 rounded-md text-sm focus:outline-none focus:border-primary-500"
              />
              <button
                onClick={handleSend}
                className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors"
              >
                Envoyer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotBubble;
