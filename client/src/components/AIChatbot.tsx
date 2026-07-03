import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, ArrowUpRight } from 'lucide-react';
import api from '../services/api/axios';

interface Message {
  sender: 'ai' | 'user';
  text: string;
  suggestedLinks?: { label: string; path: string }[];
}

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: 'Hello! I am your EstateHub AI Assistant. I can help guide you on how to list a property, schedule property visits, apply search filters, or use the mortgage calculator. What would you like to explore?' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollChat = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollChat();
  }, [messages, isOpen, loading]);

  const sendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setMessages((prev) => [...prev, { sender: 'user', text: textToSend }]);
    setInput('');
    setLoading(true);

    try {
      const response = await api.post('/ai/chat', { message: textToSend });
      const { reply, suggestedLinks } = response.data;
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: reply, suggestedLinks }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: 'Sorry, I am having trouble connecting right now. Please try again later.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const presetQuestions = [
    'How to list a property?',
    'How to schedule a visit?',
    'How do search filters work?',
    'Use mortgage calculator?'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded chat card */}
      {isOpen && (
        <div className="w-[360px] max-w-[calc(100vw-2rem)] h-[480px] bg-white border border-slate-200 shadow-2xl rounded-2xl overflow-hidden flex flex-col mb-4 animate-scale-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-200 animate-pulse" />
              <div>
                <h4 className="font-extrabold text-sm leading-tight">EstateHub Assistant</h4>
                <p className="text-[10px] text-blue-100/80">AI Guide & Support</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages block */}
          <div className="flex-1 p-4 overflow-y-auto bg-slate-50 flex flex-col gap-3">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex gap-2 max-w-[85%] ${m.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                <div className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 border ${
                  m.sender === 'user' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-slate-100 border-slate-200 text-slate-500'
                }`}>
                  {m.sender === 'user' ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5 text-blue-600" />}
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200/50 rounded-tl-none shadow-sm'
                  }`}>
                    {m.text}
                  </div>
                  {/* Render action suggestion links */}
                  {m.suggestedLinks && m.suggestedLinks.length > 0 && (
                    <div className="flex flex-col gap-1 mt-1">
                      {m.suggestedLinks.map((link, lidx) => (
                        <a
                          key={lidx}
                          href={link.path}
                          className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-200/40 px-2 py-1.5 rounded-lg hover:bg-blue-100 transition w-fit"
                        >
                          {link.label} <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 max-w-[85%] self-start">
                <div className="h-7 w-7 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                  <Bot className="h-3.5 w-3.5 text-blue-600" />
                </div>
                <div className="bg-white border border-slate-200/50 px-4 py-2.5 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce" />
                  <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick presets */}
          <div className="px-4 py-2 bg-slate-100/50 border-t border-slate-200/40 flex flex-wrap gap-1">
            {presetQuestions.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="text-[10px] font-semibold bg-white hover:bg-blue-50 border border-slate-200/60 rounded-full px-2.5 py-1 text-slate-600 hover:text-blue-600 transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Form input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-slate-200 flex items-center gap-2 bg-white">
            <input
              type="text"
              placeholder="Ask me a question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="h-8 w-8 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white flex items-center justify-center transition shadow-md"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Bubble trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none relative group"
        aria-label="Toggle AI Assistant"
      >
        <Sparkles className="h-5 w-5" />
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-rose-500 border-2 border-white rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-rose-500 border-2 border-white rounded-full" />
      </button>
    </div>
  );
};
