/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Leaf, Sparkles, Volume2, Globe } from 'lucide-react';
import { Language } from '../types';

interface EcoAssistantProps {
  lang: Language;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function EcoAssistant({ lang }: EcoAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: lang === 'fr'
        ? 'Bonjour ! Je suis Eko-ARPE, l’assistant IA d’ARPE pour l’Écologie Numérique au Cameroun. Comment puis-je vous aider aujourd’hui ?'
        : 'Hello! I am Eko-ARPE, ARPE’s intelligent AI helper for Digital Ecology in Cameroon. How may I assist you today?'
    }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Sync initial greeting when language toggles if there's only one message
  useEffect(() => {
    if (messages.length === 1) {
      setMessages([
        {
          role: 'assistant',
          content: lang === 'fr'
            ? 'Bonjour ! Je suis Eko-ARPE, l’assistant IA d’ARPE pour l’Écologie Numérique au Cameroun. Comment puis-je vous aider aujourd’hui ?'
            : 'Hello! I am Eko-ARPE, ARPE’s intelligent AI helper for Digital Ecology in Cameroon. How may I assist you today?'
        }
      ]);
    }
  }, [lang]);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    const userMsgObj: Message = { role: 'user', content: inputMsg.trim() };
    const updatedMessages = [...messages, userMsgObj];
    
    setMessages(updatedMessages);
    setInputMsg('');
    setLoading(true);

    try {
      // Call our full-stack server endpoint as required by our Guidelines
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages,
          lang: lang
        }),
      });

      const data = await res.json();
      
      if (res.ok) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.text || 'Error parsing response' }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: lang === 'fr'
              ? 'Désolé, une erreur technique s’est produite.'
              : 'Sorry, a technical connection error occurred.'
          }
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: lang === 'fr'
            ? 'Désolé, impossible de se connecter au serveur.'
            : 'Sorry, unable to connect to our server endpoint.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-100" id="eko-ai-widget">
      {/* 1. Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 bg-[#0D2B24] hover:bg-[#1F453C] text-gold hover:text-[#fff] rounded-full shadow-2xl border border-gold/40 hover:scale-105 transition-all duration-300 flex items-center gap-2 cursor-pointer group"
          id="toggle-eko-assistant-btn"
          title="Open AI Assistant"
        >
          <div className="relative">
            <Leaf className="w-6 h-6 animate-pulse-subtle" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-gold rounded-full border border-[#0D2B24]" />
          </div>
          <span className="text-xs font-display font-bold tracking-widest hidden md:inline px-1">
            Eko-ARPE AI
          </span>
        </button>
      )}

      {/* 2. Expanded Conversation Console */}
      {isOpen && (
        <div className="bg-white rounded-3xl w-[320px] sm:w-[380px] h-[480px] border border-[#efe8df] shadow-2xl overflow-hidden flex flex-col justify-between animate-scaleIn">
          {/* Header block */}
          <div className="bg-[#0D2B24] text-white p-4 flex items-center justify-between border-b border-[#507E71]/35">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-grass rounded-xl text-gold">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-xs sm:text-sm text-white tracking-tight leading-none">
                  Eko-ARPE Assistant
                </h4>
                <p className="text-[9px] text-[#A2C3BA] font-mono tracking-wider uppercase mt-1">
                  {lang === 'fr' ? '● IA ÉCOLOGIQUE ACTIVE' : '● ACTIVE GREEN IA'}
                </p>
              </div>
            </div>
            
            {/* Close */}
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#A2C3BA] hover:text-white rounded-lg hover:bg-[#1F453C] transition-colors cursor-pointer"
              aria-label="Close Assistant"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Transcript block */}
          <div className="flex-grow p-4 overflow-y-auto space-y-3 bg-beige/30">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-grass text-white rounded-br-none'
                      : 'bg-white border border-[#efe8df] text-slate-800 rounded-bl-none shadow-2xs'
                  }`}
                >
                  {/* Small identity icons inside balloons */}
                  <div className="flex items-center gap-1 mb-1 font-mono text-[8px] opacity-75">
                    {msg.role === 'assistant' ? (
                      <>
                        <Leaf className="w-2.5 h-2.5 text-gold" style={{ fill: 'currentColor' }} />
                        <span>EKO-ARPE AI</span>
                      </>
                    ) : (
                      <span>{lang === 'fr' ? 'MÉCÈNE' : 'VISITOR'}</span>
                    )}
                  </div>
                  <p>{msg.content}</p>
                </div>
              </div>
            ))}
            
            {/* Thinking indicator bubble */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#efe8df] p-3 rounded-2xl rounded-bl-none text-xs text-slate-500 flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input form */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-[#efe8df] flex gap-2 bg-white">
            <input
              type="text"
              required
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder={lang === 'fr' ? 'Posez une question écologique...' : 'Ask about Baka rights, pangolins...'}
              className="bg-beige rounded-xl flex-grow px-3 py-2 text-xs text-forest focus:outline-hidden border border-[#efe8df]"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[#0D2B24] hover:bg-forest text-gold px-3.5 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
