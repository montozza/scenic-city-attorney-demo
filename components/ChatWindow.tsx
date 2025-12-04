import React, { useEffect, useRef, useState } from 'react';
import { AgentConfig, Message, Sender } from '../types';
import { SendIcon, UserIcon } from './Icons';
import { createChatSession, streamResponse } from '../services/geminiService';

interface ChatWindowProps {
  agent: AgentConfig;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ agent }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // We keep the Chat object in a ref so it persists across renders but doesn't trigger them
  const chatSessionRef = useRef<any>(null);

  // Reset chat when agent changes
  useEffect(() => {
    chatSessionRef.current = createChatSession(agent.id);
    setMessages([{
      id: 'welcome',
      text: `Hello, I'm ${agent.name}, the ${agent.title} for Scenic City Attorneys. How can I assist you today?`,
      sender: Sender.AI,
      timestamp: new Date()
    }]);
  }, [agent]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsgText = input;
    setInput('');
    setIsLoading(true);

    const userMsg: Message = {
      id: Date.now().toString(),
      text: userMsgText,
      sender: Sender.USER,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);

    try {
      // Create a placeholder AI message for streaming
      const aiMsgId = (Date.now() + 1).toString();
      
      setMessages(prev => [...prev, {
        id: aiMsgId,
        text: '',
        sender: Sender.AI,
        timestamp: new Date()
      }]);

      await streamResponse(chatSessionRef.current, userMsgText, (text) => {
        setMessages(prev => prev.map(msg => 
          msg.id === aiMsgId ? { ...msg, text: text } : msg
        ));
      });

    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        text: "I apologize, I'm having trouble connecting to the server. Please try again.",
        sender: Sender.AI,
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
      {/* Chat Header */}
      <div className="bg-legal-navy text-white p-4 flex items-center shadow-md z-10">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${agent.avatarColor}`}>
          <span className="font-bold">{agent.name[0]}</span>
        </div>
        <div>
          <h4 className="font-serif font-bold text-lg">{agent.name}</h4>
          <span className="text-xs text-legal-gold-light uppercase tracking-widest">{agent.title}</span>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-50 chat-scroll">
        <div className="space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === Sender.USER ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex max-w-[85%] ${msg.sender === Sender.USER ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-auto shadow-sm ${
                  msg.sender === Sender.USER ? 'bg-gray-200 ml-2 text-gray-500' : `${agent.avatarColor} mr-2 text-white`
                }`}>
                  {msg.sender === Sender.USER ? <UserIcon className="w-5 h-5" /> : <span className="text-xs font-bold">{agent.name[0]}</span>}
                </div>

                {/* Bubble */}
                <div
                  className={`p-3.5 rounded-2xl shadow-sm text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.sender === Sender.USER
                      ? 'bg-white text-gray-800 rounded-br-none border border-gray-100'
                      : 'bg-legal-navy text-white rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && messages[messages.length - 1]?.sender === Sender.USER && (
             <div className="flex justify-start">
               <div className="flex items-center space-x-1 ml-12 bg-gray-100 p-3 rounded-2xl rounded-bl-none w-16 h-10">
                 <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Suggested Prompts (only if empty input) */}
      {messages.length < 3 && !isLoading && (
        <div className="px-4 py-2 bg-slate-50 overflow-x-auto whitespace-nowrap border-t border-gray-100">
          <div className="flex space-x-2">
            {agent.suggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => setInput(prompt)}
                className="text-xs bg-white border border-legal-gold text-legal-navy px-3 py-1.5 rounded-full hover:bg-legal-gold hover:text-white transition-colors"
              >
                "{prompt}"
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center space-x-2 bg-gray-50 border border-gray-200 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-legal-gold focus-within:border-transparent transition-all">
          <input
            type="text"
            className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
            placeholder={`Message ${agent.name}...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`p-2 rounded-full transition-colors ${
              !input.trim() || isLoading 
                ? 'text-gray-300' 
                : 'bg-legal-gold text-white hover:bg-yellow-600 shadow-md'
            }`}
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};