import React, { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '../services/geminiService';
import type { ChatMessage } from '../types';
import { UserIcon, BotIcon, SendIcon } from './Icons';
import Spinner from './Spinner';
import { useTranslation } from '../hooks/useTranslation';

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const botResponse = await sendChatMessage(input);
      const modelMessage: ChatMessage = { role: 'model', text: botResponse };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { role: 'model', text: t('chatError') };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-ko-purple rounded-xl shadow-2xl overflow-hidden">
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''} animate-fadeIn`}>
              {msg.role === 'model' && <span className="flex-shrink-0 w-8 h-8 rounded-full bg-ko-light-purple flex items-center justify-center text-ko-light-blue"><BotIcon /></span>}
              <div className={`p-3 rounded-lg max-w-md shadow-md ${msg.role === 'user' ? 'bg-ko-blue text-white' : 'bg-ko-light-purple text-ko-text'}`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
              {msg.role === 'user' && <span className="flex-shrink-0 w-8 h-8 rounded-full bg-ko-light-purple flex items-center justify-center text-ko-violet"><UserIcon /></span>}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3 animate-fadeIn">
               <span className="flex-shrink-0 w-8 h-8 rounded-full bg-ko-light-purple flex items-center justify-center text-ko-light-blue"><BotIcon /></span>
               <div className="p-3 rounded-lg bg-ko-light-purple">
                  <Spinner />
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="p-2 sm:p-4 border-t border-ko-light-purple/50 bg-ko-purple">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('chatPlaceholder')}
            className="flex-1 p-2 border border-ko-light-purple bg-ko-dark-purple text-ko-text rounded-lg focus:ring-2 focus:ring-ko-violet focus:outline-none transition-all"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || input.trim() === ''}
            className="p-2 text-white bg-ko-violet rounded-full disabled:bg-ko-light-purple disabled:cursor-not-allowed hover:bg-ko-blue transition-colors"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;