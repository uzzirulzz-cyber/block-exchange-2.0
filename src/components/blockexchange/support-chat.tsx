'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/lib/auth-store';
import { Headset, X, Send, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ChatMsg {
  id: string;
  sender: 'user' | 'support';
  text: string;
  time: string;
}

export function SupportChatWidget() {
  const { user, showSupportChat, setShowSupportChat } = useAuth();
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'm1',
      sender: 'support',
      text: 'Hello! Welcome to BlockExchange Ultra Support. How can I help you today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const sendMessage = () => {
    if (!input.trim()) return;
    if (!user) {
      toast.error('Please log in to use support chat.');
      return;
    }
    const userMsg: ChatMsg = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    // Auto-response
    setTimeout(() => {
      setTyping(false);
      const responses = [
        'Thank you for reaching out. Our team is reviewing your message.',
        'Got it! Is there anything else I can help you with?',
        'I understand. Let me check that for you right away.',
        'Your request has been noted. A support admin will follow up shortly.',
        'For account-specific issues, please ensure you are logged in and verified.',
      ];
      const reply: ChatMsg = {
        id: `m-${Date.now()}-r`,
        sender: 'support',
        text: responses[Math.floor(Math.random() * responses.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, reply]);
    }, 1500);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!showSupportChat && (
        <button
          onClick={() => setShowSupportChat(true)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bx-blue-gradient bx-glow-cyan flex items-center justify-center text-white shadow-2xl hover:scale-105 transition-transform"
          title="Open support chat"
          aria-label="Open support chat"
        >
          <Headset className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full ring-2 ring-[#050b18] bx-pulse-dot" />
        </button>
      )}

      {/* Chat Window */}
      {showSupportChat && (
        <div className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 max-h-[600px] rounded-3xl bx-glass-strong border border-[#00d2ff]/30 shadow-2xl flex flex-col bx-fade-in-scale">
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#007bff]/10 rounded-t-3xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bx-blue-gradient flex items-center justify-center">
                <Headset className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Support Chat</h3>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="bx-pulse-dot" />
                  Online now
                </p>
              </div>
            </div>
            <button onClick={() => setShowSupportChat(false)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 p-4 space-y-3 overflow-y-auto bx-scroll max-h-80">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs ${
                    m.sender === 'user'
                      ? 'bx-blue-gradient text-white rounded-br-sm'
                      : 'bg-white/10 text-gray-100 rounded-bl-sm border border-white/10'
                  }`}
                >
                  <p>{m.text}</p>
                  <p className={`text-[9px] mt-1 ${m.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>{m.time}</p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white/10 p-3 rounded-2xl rounded-bl-sm border border-white/10 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-white/10 rounded-b-3xl">
            {user ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type your message..."
                  className="bx-input flex-1 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className="w-9 h-9 rounded-xl bx-blue-gradient flex items-center justify-center text-white hover:opacity-90 disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="text-center py-2">
                <MessageCircle className="w-6 h-6 text-gray-500 mx-auto mb-1" />
                <p className="text-[10px] text-gray-400">Please log in to chat with support.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
