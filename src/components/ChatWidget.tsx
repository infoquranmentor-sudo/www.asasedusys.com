
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Phone, Mail, HelpCircle, ChevronRight, User } from 'lucide-react';

const FAQ_OPTIONS = [
  { id: 'enroll', label: 'How to enroll?', response: "You can enroll by clicking the 'Enroll Now' button on our homepage or in the Courses section. Simply fill out the form, and you'll receive a confirmation email with next steps!" },
  { id: 'fee', label: 'Fee Structure', response: "Our fee structure varies by course. For specific details on Islamic, Basic, or Science tracks, please connect with our support team via WhatsApp." },
  { id: 'age', label: 'Age Requirements', response: "We have programs for all ages! Junior (4-6), Mid (7-12), Senior (13-19), and Adult tracks (20+)." },
  { id: 'human', label: 'Talk to a Human', response: "I'll connect you directly to our support team. You can reach us on WhatsApp or Email below." },
];

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Assalamu Alaikum! Welcome to ASAS Support. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string, sender: 'bot' | 'user' = 'user') => {
    if (!text.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    if (sender === 'user') setInput('');

    if (sender === 'user') {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: "Thanks for your message! Our team usually responds within a few minutes. For faster support, please use the WhatsApp button below.",
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1500);
    }
  };

  const handleFAQClick = (option: typeof FAQ_OPTIONS[0]) => {
    handleSend(option.label, 'user');
    setTimeout(() => {
      handleSend(option.response, 'bot');
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[110] flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-[350px] md:w-[400px] h-[500px] md:h-[600px] bg-brand-navy-light rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden flex flex-col backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-6 gold-gradient flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-navy rounded-full flex items-center justify-center border border-white/10">
                  <User className="text-brand-gold" size={20} />
                </div>
                <div>
                  <h3 className="text-brand-navy font-bold text-sm leading-tight">ASAS Support</h3>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/60">Online Now</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-brand-navy/10 rounded-full transition-colors text-brand-navy"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Body */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth"
            >
              {messages.map((msg) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.sender === 'bot' ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={msg.id}
                  className={`flex ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
                    msg.sender === 'bot' 
                    ? 'bg-white/5 text-white/90 rounded-tl-none' 
                    : 'gold-gradient text-brand-navy font-medium rounded-tr-none'
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 px-4 py-3 rounded-2xl rounded-tl-none flex gap-1">
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}

              {/* FAQ Buttons */}
              {messages.length < 5 && !isTyping && (
                <div className="grid grid-cols-1 gap-2 pt-4">
                  <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mb-1 ml-1">Quick Links</p>
                  {FAQ_OPTIONS.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => handleFAQClick(opt)}
                      className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl text-xs text-brand-text-muted text-left transition-colors group"
                    >
                      {opt.label}
                      <ChevronRight size={14} className="text-white/20 group-hover:text-brand-gold transition-colors" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer / Input */}
            <div className="p-4 border-t border-white/5 bg-brand-navy/50">
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="relative mb-4"
              >
                <input 
                  type="text"
                  placeholder="Type a message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                />
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand-gold disabled:text-white/20 transition-colors"
                >
                  <Send size={18} />
                </button>
              </form>

              <div className="grid grid-cols-2 gap-3">
                <a 
                  href="https://wa.me/923440800880" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors"
                >
                  <Phone size={14} /> WhatsApp
                </a>
                <a 
                  href="mailto:info@asasedusys.com"
                  className="flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-white/10 text-white/60 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors"
                >
                  <Mail size={14} /> Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${
          isOpen ? 'bg-white text-brand-navy' : 'gold-gradient text-brand-navy'
        }`}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 border-4 border-brand-navy rounded-full" />
        )}
      </motion.button>
    </div>
  );
}
