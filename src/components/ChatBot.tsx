// import React, { useState, useRef, useEffect } from 'react';
// import { geminiService, ChatMessage } from '../services/geminiService';

// interface ChatBotProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
//   const [messages, setMessages] = useState<ChatMessage[]>([
//     {
//       text: "Hello! I'm your Temple Management Assistant. How can I help you today?",
//       isUser: false,
//       timestamp: new Date()
//     }
//   ]);
//   const [inputMessage, setInputMessage] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const messagesEndRef = useRef<HTMLDivElement>(null);

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   const handleSendMessage = async () => {
//     if (!inputMessage.trim() || isLoading) return;

//     const userMessage: ChatMessage = {
//       text: inputMessage,
//       isUser: true,
//       timestamp: new Date()
//     };

//     setMessages(prev => [...prev, userMessage]);
//     setInputMessage('');
//     setIsLoading(true);

//     try {
//       const response = await geminiService.sendMessage(inputMessage);
      
//       const botMessage: ChatMessage = {
//         text: response,
//         isUser: false,
//         timestamp: new Date()
//       };

//       setMessages(prev => [...prev, botMessage]);
//     } catch (error) {
//       const errorMessage: ChatMessage = {
//         text: "I'm sorry, I'm having trouble responding right now. Please try again later.",
//         isUser: false,
//         timestamp: new Date()
//       };
//       setMessages(prev => [...prev, errorMessage]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSendMessage();
//     }
//   };

//   const clearChat = () => {
//     setMessages([{
//       text: "Hello! I'm your Temple Management Assistant. How can I help you today?",
//       isUser: false,
//       timestamp: new Date()
//     }]);
//     geminiService.clearHistory();
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="chatbot-overlay">
//       <div className="chatbot-container">
//         {/* Header */}
//         <div className="chatbot-header">
//           <div className="chatbot-title">
//             <div className="chatbot-avatar">
//               <img 
//                 src="/src/components/assets/agent.jpg" 
//                 alt="AI Assistant"
//                 onError={(e) => {
//                   const target = e.target as HTMLImageElement;
//                   target.onerror = null;
//                   target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80';
//                 }}
//               />
//             </div>
//             <div>
//               <h3>Temple AI Assistant</h3>
//               <span className="status-indicator">Online</span>
//             </div>
//           </div>
//           <div className="chatbot-actions">
//             <button onClick={clearChat} className="action-btn" title="Clear chat">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
//               </svg>
//             </button>
//             <button onClick={onClose} className="action-btn" title="Close chat">
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>
//         </div>

//         {/* Messages */}
//         <div className="chatbot-messages">
//           {messages.map((message, index) => (
//             <div
//               key={index}
//               className={`message ${message.isUser ? 'user-message' : 'bot-message'}`}
//             >
//               {!message.isUser && (
//                 <div className="message-avatar">
//                   <img 
//                     src="/src/components/assets/agent.jpg" 
//                     alt="AI Assistant"
//                     onError={(e) => {
//                       const target = e.target as HTMLImageElement;
//                       target.onerror = null;
//                       target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80';
//                     }}
//                   />
//                 </div>
//               )}
//               <div className="message-content">
//                 <div className="message-text">{message.text}</div>
//                 <div className="message-time">
//                   {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//                 </div>
//               </div>
//               {message.isUser && (
//                 <div className="message-avatar user-avatar">
//                   <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
//                     <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//                   </svg>
//                 </div>
//               )}
//             </div>
//           ))}
//           {isLoading && (
//             <div className="message bot-message">
//               <div className="message-avatar">
//                 <img 
//                   src="/src/components/assets/agent.jpg" 
//                   alt="AI Assistant"
//                   onError={(e) => {
//                     const target = e.target as HTMLImageElement;
//                     target.onerror = null;
//                     target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80';
//                   }}
//                 />
//               </div>
//               <div className="message-content">
//                 <div className="typing-indicator">
//                   <span></span>
//                   <span></span>
//                   <span></span>
//                 </div>
//               </div>
//             </div>
//           )}
//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input */}
//         <div className="chatbot-input-container">
//           <div className="chatbot-input-wrapper">
//             <input
//               type="text"
//               value={inputMessage}
//               onChange={(e) => setInputMessage(e.target.value)}
//               onKeyPress={handleKeyPress}
//               placeholder="Type your message..."
//               disabled={isLoading}
//               className="chatbot-input"
//             />
//             <button
//               onClick={handleSendMessage}
//               disabled={!inputMessage.trim() || isLoading}
//               className="send-button"
//             >
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .chatbot-overlay {
//           position: fixed;
//           inset: 0;
//           background: rgba(0, 0, 0, 0.5);
//           display: flex;
//           align-items: flex-end;
//           justify-content: flex-end;
//           z-index: 1000;
//           padding: 20px;
//         }

//         .chatbot-container {
//           width: 400px;
//           height: 600px;
//           background: white;
//           border-radius: 16px;
//           box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
//           display: flex;
//           flex-direction: column;
//           overflow: hidden;
//         }

//         .chatbot-header {
//           padding: 16px;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           color: white;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }

//         .chatbot-title {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//         }

//         .chatbot-avatar {
//           width: 40px;
//           height: 40px;
//           border-radius: 50%;
//           overflow: hidden;
//           border: 2px solid rgba(255, 255, 255, 0.3);
//         }

//         .chatbot-avatar img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .chatbot-title h3 {
//           margin: 0;
//           font-size: 16px;
//           font-weight: 600;
//         }

//         .status-indicator {
//           font-size: 12px;
//           opacity: 0.8;
//           display: flex;
//           align-items: center;
//           gap: 4px;
//         }

//         .status-indicator::before {
//           content: '';
//           width: 6px;
//           height: 6px;
//           background: #10b981;
//           border-radius: 50%;
//           display: inline-block;
//         }

//         .chatbot-actions {
//           display: flex;
//           gap: 8px;
//         }

//         .action-btn {
//           background: rgba(255, 255, 255, 0.2);
//           border: none;
//           border-radius: 6px;
//           padding: 6px;
//           color: white;
//           cursor: pointer;
//           transition: background 0.2s;
//         }

//         .action-btn:hover {
//           background: rgba(255, 255, 255, 0.3);
//         }

//         .chatbot-messages {
//           flex: 1;
//           padding: 16px;
//           overflow-y: auto;
//           background: #f8fafc;
//         }

//         .message {
//           display: flex;
//           gap: 8px;
//           margin-bottom: 16px;
//         }

//         .user-message {
//           flex-direction: row-reverse;
//         }

//         .message-avatar {
//           width: 32px;
//           height: 32px;
//           border-radius: 50%;
//           overflow: hidden;
//           flex-shrink: 0;
//         }

//         .user-avatar {
//           background: #667eea;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//         }

//         .message-avatar img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//         }

//         .message-content {
//           max-width: 70%;
//         }

//         .message-text {
//           padding: 12px;
//           border-radius: 12px;
//           font-size: 14px;
//           line-height: 1.4;
//         }

//         .bot-message .message-text {
//           background: white;
//           border: 1px solid #e2e8f0;
//           border-top-left-radius: 4px;
//         }

//         .user-message .message-text {
//           background: #667eea;
//           color: white;
//           border-top-right-radius: 4px;
//         }

//         .message-time {
//           font-size: 11px;
//           color: #64748b;
//           margin-top: 4px;
//           text-align: right;
//         }

//         .user-message .message-time {
//           text-align: left;
//         }

//         .typing-indicator {
//           display: flex;
//           gap: 4px;
//           padding: 12px;
//           background: white;
//           border-radius: 12px;
//           border: 1px solid #e2e8f0;
//           width: fit-content;
//         }

//         .typing-indicator span {
//           width: 6px;
//           height: 6px;
//           background: #64748b;
//           border-radius: 50%;
//           animation: typing 1.4s infinite ease-in-out;
//         }

//         .typing-indicator span:nth-child(1) { animation-delay: 0s; }
//         .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
//         .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

//         @keyframes typing {
//           0%, 60%, 100% { transform: translateY(0); }
//           30% { transform: translateY(-4px); }
//         }

//         .chatbot-input-container {
//           padding: 16px;
//           background: white;
//           border-top: 1px solid #e2e8f0;
//         }

//         .chatbot-input-wrapper {
//           display: flex;
//           gap: 8px;
//           align-items: center;
//         }

//         .chatbot-input {
//           flex: 1;
//           padding: 12px 16px;
//           border: 1px solid #e2e8f0;
//           border-radius: 24px;
//           outline: none;
//           font-size: 14px;
//           transition: border-color 0.2s;
//         }

//         .chatbot-input:focus {
//           border-color: #667eea;
//         }

//         .chatbot-input:disabled {
//           background: #f8fafc;
//           cursor: not-allowed;
//         }

//         .send-button {
//           background: #667eea;
//           border: none;
//           border-radius: 50%;
//           padding: 10px;
//           color: white;
//           cursor: pointer;
//           transition: background 0.2s;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .send-button:hover:not(:disabled) {
//           background: #5a6fd8;
//         }

//         .send-button:disabled {
//           background: #cbd5e1;
//           cursor: not-allowed;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ChatBot;






import React, { useState, useRef, useEffect } from 'react';
import { geminiService, ChatMessage } from '../services/geminiService';
import './ChatBot.css'; // Add this import

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      text: "Hello! I'm your Temple Management Assistant. I can help you with parking information, crowd levels, emergency alerts, queue management, and general temple operations. How can I assist you today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      text: inputMessage,
      isUser: true,
      timestamp: new Date()
    };
  const handleSendMessage = async () => {
  if (!inputMessage.trim() || isLoading) return;

  const userMessage: ChatMessage = {
    text: inputMessage,
    isUser: true,
    timestamp: new Date()
  };

  setMessages(prev => [...prev, userMessage]);
  setInputMessage('');
  setIsLoading(true);

  try {
    const response = await geminiService.sendMessage(inputMessage);
    
    const botMessage: ChatMessage = {
      text: response,
      isUser: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
  } catch (error) {
    console.error('Chat error:', error);
    const errorMessage: ChatMessage = {
      text: "I apologize, but I'm having trouble connecting to our service right now. Please try again in a moment or contact the temple information desk for immediate assistance.",
      isUser: false,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, errorMessage]);
  } finally {
    setIsLoading(false);
  }
};

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await geminiService.sendMessage(inputMessage);
      
      const botMessage: ChatMessage = {
        text: response,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        text: "I'm currently experiencing technical difficulties. For immediate assistance, please contact the temple management desk at extension 101.",
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      text: "Hello! I'm your Temple Management Assistant. I can help you with parking information, crowd levels, emergency alerts, queue management, and general temple operations. How can I assist you today?",
      isUser: false,
      timestamp: new Date()
    }]);
    geminiService.clearHistory();
  };

  if (!isOpen) return null;

  return (
    <div className="chatbot-overlay">
      <div className="chatbot-container">
        {/* Header */}
        <div className="chatbot-header">
          <div className="chatbot-title">
            <div className="chatbot-avatar">
              <img 
                src="/src/components/assets/agent.jpg" 
                alt="AI Assistant"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80';
                }}
              />
            </div>
            <div>
              <h3>Temple AI Assistant</h3>
              <span className="status-indicator">Online</span>
            </div>
          </div>
          <div className="chatbot-actions">
            <button onClick={clearChat} className="action-btn" title="Clear chat">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
            <button onClick={onClose} className="action-btn" title="Close chat">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="chatbot-messages">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.isUser ? 'user-message' : 'bot-message'}`}
            >
              {!message.isUser && (
                <div className="message-avatar">
                  <img 
                    src="/src/components/assets/agent.jpg" 
                    alt="AI Assistant"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80';
                    }}
                  />
                </div>
              )}
              <div className="message-content">
                <div className="message-text">{message.text}</div>
                <div className="message-time">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              {message.isUser && (
                <div className="message-avatar user-avatar">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="message bot-message">
              <div className="message-avatar">
                <img 
                  src="/src/components/assets/agent.jpg" 
                  alt="AI Assistant"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80';
                  }}
                />
              </div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="chatbot-input-container">
          <div className="chatbot-input-wrapper">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about parking, crowds, alerts, or temple services..."
              disabled={isLoading}
              className="chatbot-input"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="send-button"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;