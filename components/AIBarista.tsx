import React, { useState, useRef, useEffect } from 'react';
import { getBaristaResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

export const AIBarista: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'いらっしゃいませ。Komorebi Caféへようこそ。\n今の気分はいかがですか？あなたにぴったりの一杯をご提案します。' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: inputText };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    const responseText = await getBaristaResponse(inputText);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 bg-coffee-dark text-white p-4 rounded-full shadow-xl hover:bg-coffee-medium transition-all duration-300 flex items-center gap-2 group"
      >
        <span className="text-2xl">☕</span>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-serif">
          AI Barista
        </span>
      </button>

      {/* Chat Interface */}
      <div className={`fixed bottom-24 right-6 w-80 md:w-96 bg-white rounded-lg shadow-2xl z-40 border border-coffee-light transition-all duration-300 origin-bottom-right transform ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}>
        
        {/* Header */}
        <div className="bg-coffee-dark text-white p-4 rounded-t-lg flex justify-between items-center">
          <div>
            <h3 className="font-serif text-lg tracking-wide">AI Concierge</h3>
            <p className="text-xs text-white/70 font-sans">なんでも相談してください</p>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 bg-cream space-y-4 font-sans text-sm">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[80%] p-3 rounded-lg leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user' 
                    ? 'bg-coffee-medium text-white rounded-br-none' 
                    : 'bg-white text-coffee-dark border border-coffee-light/50 rounded-bl-none shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-lg rounded-bl-none border border-coffee-light/50 shadow-sm">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-coffee-light rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-coffee-light rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-coffee-light rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-coffee-light rounded-b-lg">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="眠気覚ましに良いものは？"
              className="flex-1 p-2 text-sm border border-coffee-light rounded focus:outline-none focus:border-coffee-medium bg-gray-50 text-coffee-dark"
            />
            <button 
              onClick={handleSendMessage}
              disabled={isLoading || !inputText.trim()}
              className="p-2 bg-coffee-dark text-white rounded hover:bg-coffee-medium disabled:opacity-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};