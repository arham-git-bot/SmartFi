import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, X, Bot, User } from 'lucide-react';
import { mockAIResponses } from '../../utils/mockData';

const AIChat = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: "Hi! I'm your FinGuard AI assistant. Ask me anything about your finances!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let response = "I can help you with debt analysis, tax savings, and budgeting. What specific area would you like to explore?";
      
      // Check for keywords and provide relevant response
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('afford') && lowerInput.includes('iphone')) {
        response = mockAIResponses['can i afford'].iphone;
      } else if (lowerInput.includes('afford') && lowerInput.includes('bike')) {
        response = mockAIResponses['can i afford'].bike;
      } else if (lowerInput.includes('tax') && lowerInput.includes('save')) {
        response = mockAIResponses.tax.save;
      } else if (lowerInput.includes('emergency')) {
        response = mockAIResponses.savings.emergency;
      } else if (lowerInput.includes('debt')) {
        response = mockAIResponses.debt.reduce;
      }

      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'bot',
        text: response
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-200 flex flex-col h-[500px]">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-500 rounded-full flex items-center justify-center mr-3">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold">FinGuard AI</h3>
            <p className="text-xs text-green-600">● Online</p>
          </div>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start max-w-[80%] ${
              message.type === 'user' ? 'flex-row-reverse' : ''
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'user' 
                  ? 'bg-primary-100 ml-2' 
                  : 'bg-gray-100 mr-2'
              }`}>
                {message.type === 'user' ? (
                  <User className="w-4 h-4 text-primary-600" />
                ) : (
                  <Bot className="w-4 h-4 text-gray-600" />
                )}
              </div>
              <div className={`px-4 py-2 rounded-lg ${
                message.type === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {message.text}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t p-4">
        <div className="flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about loans, taxes, savings..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            onClick={handleSend}
            className="ml-2 p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex gap-2 mt-2">
          <button className="text-xs bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">
            Can I afford iPhone?
          </button>
          <button className="text-xs bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">
            Tax savings?
          </button>
          <button className="text-xs bg-gray-100 px-2 py-1 rounded hover:bg-gray-200">
            Emergency fund?
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;