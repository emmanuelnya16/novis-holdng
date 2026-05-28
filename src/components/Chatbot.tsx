import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, MessageSquare } from 'lucide-react';
import { Message } from '../types';

interface ChatbotProps {
  language: 'FR' | 'EN';
}

export default function Chatbot({ language }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text:
        language === 'FR'
          ? 'Bonjour ! Je suis l\'assistant IA de NOVIS HOLDING CAMEROUN. Comment puis-je vous accompagner dans vos ambitions financières aujourd\'hui ?'
          : 'Hello! I am the AI assistant of NOVIS HOLDING CAMEROUN. How can I accompany you in your financial ambitions today?',
      timestamp: new Date()
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || userInput;
    if (!text.trim()) return;

    if (!textToSend) {
      setUserInput('');
    }

    const newUserMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setIsTyping(true);

    try {
      // Connect to our Express server backend `/api/chat`
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          prompt: text,
          language
        })
      });

      if (!response.ok) {
        throw new Error('API error');
      }

      const data = await response.json();
      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botResponse]);
    } catch (err) {
      const errorResponse: Message = {
        id: `bot-err-${Date.now()}`,
        sender: 'bot',
        text:
          language === 'FR'
            ? 'Navré, j\'ai rencontré une perturbation technique lors de la connexion avec nos serveurs de Bastos. Veuillez réessayer d\'ici un instant.'
            : 'Sorry, I encountered a technical issue connecting to our Bastos servers. Please try again in an instant.',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions =
    language === 'FR'
      ? [
          'Qui est le gérant de Novis ?',
          'Quelles sont vos 3 activités ?',
          'Où se trouve votre siège ?',
          'Soumettre un projet de financement'
        ]
      : [
          'Who is the manager of Novis?',
          'What are your 3 core pillars?',
          'Where is your office located?',
          'Submit a financing proposal'
        ];

  return (
    <div id="novis-assistant-wrapper" className="fixed bottom-8 right-8 z-50 font-sans">
      {/* Tooltip hint above float when closed */}
      {!isOpen && (
        <div className="absolute right-20 bottom-3 bg-white dark:bg-novis-blue text-novis-blue dark:text-white text-[12px] font-bold py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap animate-bounce pointer-events-none hidden md:block">
          {language === 'FR' ? 'Discutons de votre projet !' : 'Let\'s talk about your project!'}
          <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 border-l-[4px] border-l-white dark:border-l-novis-blue border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
        </div>
      )}

      {/* Floater Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 cursor-pointer ${
          isOpen ? 'bg-novis-orange-burnt' : 'bg-novis-blue hover:bg-novis-blue-vivid'
        }`}
        title={language === 'FR' ? 'Ouvrir l\'assistant IA' : 'Open AI Assistant'}
      >
        {isOpen ? <X size={24} /> : <Bot size={24} />}
      </button>

      {/* Chat Windows Dialog */}
      {isOpen && (
        <div
          id="chatbot-messages-container"
          className="absolute bottom-20 right-0 w-[320px] md:w-[380px] h-[480px] bg-white dark:bg-novis-blue-dark rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-novis-blue-dark to-novis-blue p-4 flex items-center justify-between text-white border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800/80 border border-novis-gold flex items-center justify-center text-novis-gold">
                <Sparkles size={20} className="text-novis-gold animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-sm">NOVIS Assistant IA</span>
                <span className="text-[10px] text-novis-gold font-montserrat tracking-wider flex items-center gap-1 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                  {language === 'FR' ? 'Yaoundé-Bastos' : 'Bastos HQ'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 transition-colors text-slate-300 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat content scroll body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-slate-900/50">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] p-3.5 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-novis-blue-vivid text-white rounded-2xl rounded-tr-none shadow-sm'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-800 shadow-xs'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 px-1 font-mono">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex flex-col items-start">
                <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl rounded-tl-none p-3 shadow-xs">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-novis-orange rounded-full animate-bounce duration-300" />
                    <span className="w-1.5 h-1.5 bg-novis-orange rounded-full animate-bounce duration-300 [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-novis-orange rounded-full animate-bounce duration-300 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts Grid */}
          {messages.length === 1 && (
            <div className="bg-slate-50 dark:bg-slate-900/50 px-4 pb-2">
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(sug)}
                    className="text-[11px] bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 py-1.5 px-2.5 rounded-lg text-left transition-colors cursor-pointer"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Panel footer */}
          <div className="p-3 bg-white dark:bg-novis-blue-dark border-t border-slate-100 dark:border-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder={
                  language === 'FR' ? 'Rédiger une question...' : 'Write your draft inquiry...'
                }
                className="flex-1 text-sm bg-slate-100 dark:bg-slate-800 border-none outline-none focus:outline-none focus:ring-2 focus:ring-novis-orange rounded-full py-2.5 px-4 text-slate-800 dark:text-white"
              />
              <button
                type="submit"
                className="p-2.5 bg-novis-orange hover:bg-novis-orange-burnt text-white rounded-full transition-colors shrink-0 cursor-pointer"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
