import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FarmChat({ farmId, farmName }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Fetch chat history
  useEffect(() => {
    const fetchChatHistory = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/v1/chat/${farmId}`);
        if (response.ok) {
          const data = await response.json();
          setMessages(data);
        }
      } catch (error) {
        console.error("Failed to fetch chat history:", error);
      }
    };

    fetchChatHistory();
  }, [farmId]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput('');
    setIsLoading(true);

    // Optimistically add user message
    const tempUserMsg = { id: Date.now(), sender: 'User', message: userMsg };
    setMessages(prev => [...prev, tempUserMsg]);

    try {
      const response = await fetch('http://localhost:5000/api/v1/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          farmId: farmId,
          message: userMsg,
          sender: 'User'
        })
      });

      if (response.ok) {
        const data = await response.json();
        // Replace temp msg and add AI msg
        setMessages(prev => [
          ...prev.filter(m => m.id !== tempUserMsg.id),
          data.userMessage,
          data.aiMessage
        ]);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error(error);
      // Fallback AI msg if backend fails
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'AI',
        message: "Sorry, I am offline right now. Could not process your request."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[400px] w-[350px] bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Chat Header */}
      <div className="bg-brand text-white p-3 flex items-center justify-between shadow-sm z-10">
        <div>
          <h3 className="font-bold text-sm leading-tight">AgroVision AI</h3>
          <p className="text-[10px] text-brand-100 opacity-90">{farmName}</p>
        </div>
        <Bot className="w-5 h-5 text-white/80" />
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50/50 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-400 text-xs mt-10">
            Ask me anything about {farmName}!
          </div>
        )}
        
        {messages.map((msg, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id || idx}
            className={`flex flex-col ${msg.sender === 'User' ? 'items-end' : 'items-start'}`}
          >
            <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === 'User' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.sender === 'User' ? 'bg-gray-200 text-gray-600' : 'bg-brand/10 text-brand'
              }`}>
                {msg.sender === 'User' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>
              <div className={`p-2.5 rounded-2xl text-sm ${
                msg.sender === 'User' 
                  ? 'bg-brand text-white rounded-br-none' 
                  : 'bg-white border border-gray-100 text-gray-700 rounded-bl-none shadow-sm'
              }`}>
                {msg.message}
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-2 max-w-[85%]">
             <div className="w-6 h-6 rounded-full flex items-center justify-center bg-brand/10 text-brand">
                <Bot className="w-3.5 h-3.5" />
             </div>
             <div className="p-3 bg-white border border-gray-100 rounded-2xl rounded-bl-none shadow-sm">
               <Loader2 className="w-4 h-4 text-brand animate-spin" />
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100">
        <div className="relative flex items-center">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="w-full pl-4 pr-10 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 focus:border-brand/50 transition-all"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-1.5 bg-brand text-white rounded-full hover:bg-brand-dark transition-colors disabled:opacity-50 disabled:hover:bg-brand"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
