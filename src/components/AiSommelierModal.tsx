import React, { useState } from 'react';
import { 
  Sparkles, 
  X, 
  Wine, 
  Send, 
  Utensils, 
  Clock, 
  Flame, 
  Heart,
  Bot
} from 'lucide-react';
import { MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';

interface AiSommelierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDishByName?: (name: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  recommendedDishes?: string[];
}

export const AiSommelierModal: React.FC<AiSommelierModalProps> = ({
  isOpen,
  onClose,
  onSelectDishByName
}) => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "¡Hola! I am Gabriel's Virtual Sommelier & Gastronomy Concierge at Placeta del Pi. Ask me anything about wine pairings, paella varieties, gluten-free choices, or our famous Sangria de Cava!",
      recommendedDishes: ['Seafood Paella Gabriel', 'Sangria de Cava con Frutos Rojos', 'Patatas Bravas Gabriel']
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    'What wine pairs best with Seafood Paella?',
    'Ideal dinner plan for 2 people?',
    'What is Sangria de Cava?',
    'Gluten-free menu highlights?',
    'Tell me about the Razor Clams (Navajas)'
  ];

  const handleSendMessage = (textToSend?: string) => {
    const messageText = textToSend || query;
    if (!messageText.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: messageText
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const lower = messageText.toLowerCase();
      let reply = '';
      let recs: string[] = [];

      if (lower.includes('wine') || lower.includes('pair')) {
        reply = "For our **Seafood Paella Gabriel**, our Head Sommelier strongly recommends a chilled **Albariño (D.O. Rías Baixas)** or our house-made **Sangria de Cava with wild berries**. The crisp minerality and gentle effervescence cut through the rich saffron shellfish broth perfectly. If you are having our Grilled Entrecôte or Jamón Ibérico, go with our **Rioja Reserva**!";
        recs = ['Seafood Paella Gabriel', 'Sangria de Cava con Frutos Rojos', 'Rioja Reserva D.O.'];
      } else if (lower.includes('2 people') || lower.includes('two') || lower.includes('couple')) {
        reply = "For 2 diners, here is Gabriel's classic Gothic Quarter feast:\n1. Start with **Pan con Tomate & Jamón Ibérico** + crispy **Patatas Bravas**.\n2. Add sizzling **Gambas al Ajillo** or **Navajas a la Plancha**.\n3. Share our signature **Seafood Paella Gabriel** or **Arròs Negre**.\n4. Finish with an authentic caramelized **Crema Catalana** and a 1-liter pitcher of **Sangria**!";
        recs = ['Pan con Tomate & Jamón Ibérico', 'Patatas Bravas Gabriel', 'Seafood Paella Gabriel', 'Crema Catalana'];
      } else if (lower.includes('sangria') || lower.includes('cava')) {
        reply = "Our **Sangria de Cava** is crafted with chilled Catalan Brut sparkling wine, fresh strawberries, raspberries, fresh mint leaves, and peach liqueur. It is significantly lighter and more effervescent than traditional red wine sangria, making it our guests' #1 favorite for warm terrace evenings at Placeta del Pi!";
        recs = ['Sangria de Cava con Frutos Rojos', 'Gabriel Signature Red Sangria'];
      } else if (lower.includes('gluten') || lower.includes('celiac') || lower.includes('allergy')) {
        reply = "Great news! Most of our premier dishes are naturally **Gluten-Free**:\n- Seafood Paella Gabriel (simmered with rice and natural fish stock)\n- Arròs Negre (Black Rice)\n- Gambas al Ajillo\n- Gould's Razor Clams (Navajas)\n- Pulpo a la Gallega\n- Crema Catalana & Tarta de Santiago (flourless almond cake!).\nJust inform your server when you sit down!";
        recs = ['Seafood Paella Gabriel', 'Gould’s Razor Shell Clams (Navajas)', 'Tarta de Santiago'];
      } else if (lower.includes('razor') || lower.includes('navajas')) {
        reply = "Our **Navajas de la Costa** (Gould's Razor Shell Clams) are caught fresh from coastal waters, grilled fast on our volcanic plancha with extra virgin olive oil, minced garlic, sea salt crystals, and freshly squeezed lemon. They are super sweet, tender, and pair flawlessly with a cold Estrella Damm draft beer or crisp Cava.";
        recs = ["Gould's Razor Shell Clams (Navajas)", 'Estrella Damm Draught Beer'];
      } else {
        reply = "Gabriel specializes in Mediterranean seafood, authentic saffron paellas, and handcrafted Catalan tapas right by Santa Maria del Pi basilica. Whether you crave our Cazuela de Mariscos, Crispy Bravas, or refreshing Sangria, everything is prepared fresh to order!";
        recs = ['Seafood Paella Gabriel', 'Cazuela de Mariscos Variados Gabriel', 'Patatas Bravas Gabriel'];
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: reply,
        recommendedDishes: recs
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn font-sans">
      <div className="relative w-full max-w-2xl bg-[#FAF9F6] border border-black/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[85vh] max-h-[700px] text-[#1A1A1A]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#EAE7E1] border-b border-black/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-bold shadow-sm">
              <Wine className="w-5 h-5 text-[#D48806]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif italic text-xl font-bold text-[#1A1A1A]">
                  Gabriel’s Sommelier Concierge
                </h3>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#1B4F72]/10 text-[#1B4F72] border border-[#1B4F72]/20 font-bold uppercase tracking-wider">
                  AI Advisor
                </span>
              </div>
              <p className="text-[11px] text-[#1A1A1A]/60">
                Paella Pairings, Wine Suggestions & Tapas Guidance
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#1A1A1A] text-white rounded-br-none shadow-sm'
                    : 'bg-[#FFFFFF] text-[#1A1A1A] border border-black/10 rounded-bl-none shadow-sm'
                }`}
              >
                <p className={`whitespace-pre-line ${msg.sender === 'ai' ? 'font-serif text-sm italic' : ''}`}>{msg.text}</p>

                {/* Recommended Dish Cards inside Chat */}
                {msg.recommendedDishes && msg.recommendedDishes.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-black/10 space-y-1.5 font-sans">
                    <span className="text-[10px] uppercase font-bold text-[#C05621] tracking-wider block">
                      Recommended on Our Menu:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {msg.recommendedDishes.map((dishName) => (
                        <a
                          key={dishName}
                          href="#menu"
                          onClick={() => {
                            onClose();
                            if (onSelectDishByName) onSelectDishByName(dishName);
                          }}
                          className="pill-btn inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#EAE7E1] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] border border-black/10 transition-colors"
                        >
                          <Utensils className="w-3 h-3 text-[#D48806]" />
                          <span>{dishName}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-[#1A1A1A]/60 bg-[#FFFFFF] border border-black/10 px-4 py-2.5 rounded-2xl w-fit">
              <span className="w-2 h-2 rounded-full bg-[#C05621] animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-[#C05621] animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-[#C05621] animate-bounce [animation-delay:0.4s]"></span>
              <span className="text-[11px] font-medium">Gabriel Sommelier is typing...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-[#EAE7E1] border-t border-black/10 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <span className="text-[10px] text-[#1A1A1A]/60 font-bold uppercase tracking-wider whitespace-nowrap pl-1">
            Try:
          </span>
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              className="pill-btn bg-[#FAF9F6] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] border border-black/15 text-[11px] whitespace-nowrap transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 sm:p-4 bg-[#FAF9F6] border-t border-black/10 flex items-center gap-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about wine pairing, seafood paella, sangria..."
            className="flex-1 px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
          />
          <button
            type="submit"
            disabled={!query.trim()}
            className="pill-btn px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#C05621] text-white text-xs font-bold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Send className="w-3.5 h-3.5 text-[#D48806]" />
            <span className="hidden sm:inline">Ask</span>
          </button>
        </form>

      </div>
    </div>
  );
};
