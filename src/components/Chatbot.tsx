import { useState, useRef, useEffect, ComponentType } from 'react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  Building,
  ChartLine,
  Coins,
  Rocket,
  Handshake,
  ShieldCheck,
  Phone,
  User,
  ListTodo,
  HelpCircle,
  Menu,
  ChevronLeft
} from 'lucide-react';
import { Message } from '../types';
import {
  NOVIS_KB,
  CATEGORIES,
  WELCOME_MESSAGE_FR,
  WELCOME_MESSAGE_EN,
  findBestAnswer,
  getSuggestions,
  CategoryItem
} from '../data/chatbotKb';

// Map string icon names to Lucide icons
const IconMap: Record<string, ComponentType<any>> = {
  Building: Building,
  ChartLine: ChartLine,
  Cash: Coins,
  Rocket: Rocket,
  Handshake: Handshake,
  ShieldCheck: ShieldCheck,
  Phone: Phone,
  User: User,
  ListCheck: ListTodo,
  HelpCircle: HelpCircle
};

interface ChatbotProps {
  language: 'FR' | 'EN';
}

export default function Chatbot({ language }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  // State for chosen category to show suggested question pills
  const [selectedCategory, setSelectedCategory] = useState<string>('presentation');
  
  // State to toggle category sidebar on mobile
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chatbot with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'init-1',
          sender: 'bot',
          text: language === 'FR' ? WELCOME_MESSAGE_FR : WELCOME_MESSAGE_EN,
          timestamp: new Date()
        }
      ]);
    }
  }, [language]);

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

    // Add user message to UI
    const newUserMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setIsTyping(true);
    setIsSidebarOpenMobile(false);

    // Simulate thinking delay (typing animation)
    const typingDelay = Math.min(800 + Math.random() * 500, 1500);
    
    setTimeout(() => {
      // Find answer inside local Knowledge Base (No API, 100% pre-meditated, robust, instant)
      const answer = findBestAnswer(text, NOVIS_KB, language);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: answer,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, typingDelay);
  };

  // Get current active questions based on selected category
  const activeSuggestions = getSuggestions(selectedCategory, 5);

  return (
    <div id="novis-assistant-wrapper" className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Tooltip hint above float when closed */}
      {!isOpen && (
        <div className="absolute right-20 bottom-3 bg-white dark:bg-novis-blue text-novis-blue dark:text-white text-[12px] font-bold py-2 px-4 rounded-xl shadow-xl whitespace-nowrap animate-bounce pointer-events-none hidden md:block border border-slate-100 dark:border-slate-800">
          {language === 'FR' ? 'Une question ? Discutons ! 💬' : 'Any questions? Let\'s talk! 💬'}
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
        {isOpen ? <X size={24} /> : <Bot size={26} className="animate-pulse" />}
      </button>

      {/* Chat Windows Dialog */}
      {isOpen && (
        <div
          id="chatbot-messages-container"
          className="absolute bottom-20 right-0 w-[92vw] sm:w-[400px] md:w-[720px] h-[550px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          
          {/* ======================================================== */}
          {/* DESKTOP SIDEBAR: 10 Categories List                       */}
          {/* ======================================================== */}
          <div className="hidden md:flex flex-col w-[240px] bg-slate-50 dark:bg-slate-950/70 border-r border-slate-100 dark:border-slate-800/80 p-4 shrink-0 overflow-y-auto">
            <h4 className="text-xs font-montserrat font-bold tracking-wider text-slate-400 dark:text-slate-500 mb-3 px-2 uppercase">
              {language === 'FR' ? 'Catégories' : 'Categories'}
            </h4>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map((cat: CategoryItem) => {
                const IconComponent = IconMap[cat.icon] || HelpCircle;
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      // Auto trigger first question presentation if user clicks category
                      const questions = getSuggestions(cat.id, 1);
                      if (questions.length > 0) {
                        // We just update the state of selection
                      }
                    }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-novis-blue text-white shadow-md dark:bg-novis-blue'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <IconComponent size={16} className={isActive ? 'text-novis-gold' : 'text-slate-400 dark:text-slate-500'} />
                    <span className="truncate">{cat.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-auto pt-4 border-t border-slate-200/50 dark:border-slate-800/50 text-[10px] text-center text-slate-400 font-mono">
              NOVIS KB v1.0 • Offline Match
            </div>
          </div>

          {/* ======================================================== */}
          {/* MOBILE SLIDE-IN SIDEBAR: Categories Menu                   */}
          {/* ======================================================== */}
          {isSidebarOpenMobile && (
            <div className="absolute inset-0 z-30 bg-black/50 backdrop-blur-xs md:hidden flex justify-start">
              <div className="w-[70%] max-w-[280px] h-full bg-white dark:bg-slate-900 p-4 flex flex-col animate-in slide-in-from-left duration-200">
                <div className="flex items-center justify-between mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <span className="font-display font-semibold text-sm text-novis-blue dark:text-white">
                    {language === 'FR' ? 'Choisir un sujet' : 'Choose a topic'}
                  </span>
                  <button onClick={() => setIsSidebarOpenMobile(false)} className="p-1 text-slate-400 hover:text-slate-600">
                    <X size={18} />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto flex flex-col gap-1">
                  {CATEGORIES.map((cat: CategoryItem) => {
                    const IconComponent = IconMap[cat.icon] || HelpCircle;
                    const isActive = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setIsSidebarOpenMobile(false);
                        }}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'bg-novis-blue text-white shadow-md'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <IconComponent size={16} className={isActive ? 'text-novis-gold' : 'text-slate-400'} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="flex-1" onClick={() => setIsSidebarOpenMobile(false)} />
            </div>
          )}

          {/* ======================================================== */}
          {/* MAIN CHAT BODY PANEL                                     */}
          {/* ======================================================== */}
          <div className="flex-1 flex flex-col h-full bg-slate-50 dark:bg-slate-900/40 relative">
            
            {/* Header */}
            <div className="bg-gradient-to-r from-novis-blue-dark to-novis-blue p-4 flex items-center justify-between text-white border-b border-white/5 shrink-0 z-10 shadow-md">
              <div className="flex items-center gap-3">
                {/* Mobile categories drawer toggle */}
                <button
                  onClick={() => setIsSidebarOpenMobile(true)}
                  className="md:hidden p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors mr-1 cursor-pointer"
                  title="Menu sujets"
                >
                  <Menu size={16} />
                </button>
                <div className="w-10 h-10 rounded-full bg-slate-800/80 border border-novis-gold flex items-center justify-center text-novis-gold shrink-0">
                  <Sparkles size={18} className="text-novis-gold animate-pulse" />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-semibold text-sm">NOVIS Expert IA</span>
                  <span className="text-[9px] text-novis-gold font-montserrat tracking-wider flex items-center gap-1 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                    {language === 'FR' ? 'Base de Savoir Officielle' : 'Official Knowledge Base'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 transition-colors text-slate-300 hover:text-white cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Mobile quick horizontal category selection list */}
            <div className="md:hidden flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-slate-900 overflow-x-auto shrink-0 scrollbar-none border-b border-slate-100 dark:border-slate-800/50">
              {CATEGORIES.map((cat: CategoryItem) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-novis-blue text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Chat content scroll body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-900/30 flex flex-col">
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} animate-in fade-in duration-200`}>
                    <div
                      className={`max-w-[90%] p-3.5 text-sm leading-relaxed shadow-xs ${
                        isUser
                          ? 'bg-novis-blue-vivid text-white rounded-2xl rounded-tr-none'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-800/80 shadow-xs'
                      }`}
                    >
                      <p className="whitespace-pre-line font-light">{msg.text}</p>
                    </div>
                    <span className="text-[8px] text-slate-400 mt-1 px-1 font-mono">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex flex-col items-start animate-in fade-in duration-200">
                  <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-2xl rounded-tl-none px-4 py-3 shadow-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-novis-orange rounded-full animate-bounce duration-300" />
                      <span className="w-2 h-2 bg-novis-orange rounded-full animate-bounce duration-300 [animation-delay:150ms]" />
                      <span className="w-2 h-2 bg-novis-orange rounded-full animate-bounce duration-300 [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Prompts Pills (Dynamic on currently selected Category) */}
            <div className="bg-white dark:bg-slate-900/90 border-t border-slate-100 dark:border-slate-800/60 p-3 shrink-0">
              <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase font-montserrat tracking-wider mb-2 flex items-center gap-1.5">
                <Sparkles size={10} className="text-novis-gold" />
                {language === 'FR' ? 'Questions suggérées' : 'Suggested questions'} :
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-[70px] overflow-y-auto scrollbar-thin">
                {activeSuggestions.map((sug) => (
                  <button
                    key={sug.id}
                    onClick={() => handleSend(sug.question)}
                    className="text-[11px] font-medium bg-slate-50 hover:bg-slate-100 active:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60 py-1.5 px-3 rounded-lg text-left transition-colors cursor-pointer shrink-0 truncate max-w-[280px] sm:max-w-[340px]"
                    title={sug.question}
                  >
                    {sug.question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Panel footer */}
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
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
                    language === 'FR' ? 'Rechercher un sujet ou poser une question...' : 'Search a topic or write a question...'
                  }
                  className="flex-1 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/80 border-none outline-none focus:outline-none focus:ring-1 focus:ring-novis-orange rounded-xl py-3 px-4 text-slate-800 dark:text-white transition-all"
                />
                <button
                  type="submit"
                  className="p-3 bg-novis-orange hover:bg-novis-orange-burnt text-white rounded-xl transition-colors shrink-0 cursor-pointer shadow-md shadow-novis-orange/20"
                >
                  <Send size={15} />
                </button>
              </form>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
