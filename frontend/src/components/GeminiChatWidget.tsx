import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Mic, X, Volume2, MicOff } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { useLanguage } from '../contexts/LanguageContext';
import toast from 'react-hot-toast';

interface Message {
  type: 'user' | 'bot';
  text: string;
  timestamp: string;
  actions?: Array<{ label: string; url: string }>;
  voiceInput?: boolean;
}

const GeminiChatWidget: React.FC = () => {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognition = useRef<any>(null);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognition.current = new SpeechRecognition();
      recognition.current.continuous = false;
      recognition.current.interimResults = false;
      recognition.current.lang = language === 'hi' ? 'hi-IN' : 'en-US';

      recognition.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
        // Auto-send voice input
        handleSendMessage(transcript, true);
      };

      recognition.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        toast.error('Voice recognition failed. Please try again.');
      };

      recognition.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [language]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Add welcome message when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        type: 'bot',
        text: language === 'hi'
          ? 'नमस्ते! मैं आपका एमएसएमई सहायक हूं। मैं पंजीकरण, सरकारी योजनाओं, स्मार्ट जोन सेवाओं, अनुपालन, और क्रेडिट मार्केटप्लेस में आपकी सहायता कर सकता हूं। आप मुझसे क्या पूछना चाहते हैं?'
          : 'Hello! I\'m your MSME Assistant powered by Gemini AI. I can help you with registration, government schemes, smart zone services, compliance tracking, and credit marketplace. What would you like to know?',
        timestamp: new Date().toISOString(),
        actions: [
          { label: language === 'hi' ? 'पंजीकरण सहायता' : 'Registration Help', url: '/registration' },
          { label: language === 'hi' ? 'योजनाएं देखें' : 'View Schemes', url: '/schemes' },
          { label: language === 'hi' ? 'जोन सेवाएं' : 'Zone Services', url: '/zones' },
          { label: language === 'hi' ? 'क्रेडिट मार्केटप्लेस' : 'Credit Marketplace', url: '/credit' }
        ]
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length, language]);

  const handleSendMessage = async (text?: string, voiceInput = false) => {
    const messageText = text || inputText;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      type: 'user',
      text: messageText,
      timestamp: new Date().toISOString(),
      voiceInput
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/gemini-chat/query`, {
        inputText: messageText,
        sessionId: sessionId || undefined,
        inputLanguage: language,
        voiceInput
      });

      // Update session ID if new
      if (!sessionId && response.data.sessionId) {
        setSessionId(response.data.sessionId);
      }

      const botMessage: Message = {
        type: 'bot',
        text: response.data.replyText,
        timestamp: new Date().toISOString(),
        actions: response.data.replyActions || []
      };

      setMessages(prev => [...prev, botMessage]);

      // Speak the response if TTS is available and response is not too long
      if ('speechSynthesis' in window && response.data.replyText && response.data.replyText.length < 500) {
        speakText(response.data.replyText);
      }

    } catch (error: any) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        type: 'bot',
        text: language === 'hi'
          ? 'क्षमा करें, मुझे आपके प्रश्न का उत्तर देने में कोई समस्या हुई है। कृपया बाद में पुनः प्रयास करें।'
          : 'Sorry, I encountered an error processing your question. Please try again later.',
        timestamp: new Date().toISOString(),
        actions: [
          { label: language === 'hi' ? 'सहायता संपर्क करें' : 'Contact Support', url: '/support' }
        ]
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      // Stop any ongoing speech
      speechSynthesis.cancel();

      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1;

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const startListening = () => {
    if (recognition.current && !isListening) {
      setIsListening(true);
      recognition.current.start();
    }
  };

  const stopListening = () => {
    if (recognition.current && isListening) {
      recognition.current.stop();
      setIsListening(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setSessionId('');
    stopSpeaking();
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all z-50 ${
          isOpen
            ? 'bg-red-600 hover:bg-red-700'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
        } text-white group`}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <div className="relative">
            <MessageCircle className="h-6 w-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col z-50 overflow-hidden">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">MSME Assistant</h3>
                <p className="text-sm text-blue-100">
                  {language === 'hi' ? 'जेमिनी AI द्वारा संचालित' : 'Powered by Gemini AI'}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {isSpeaking && (
                  <button
                    onClick={stopSpeaking}
                    className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={clearChat}
                  className="p-1 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  title="Clear chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl text-sm shadow-sm ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-900 border border-gray-200'
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.voiceInput && message.type === 'user' && (
                      <Mic className="h-3 w-3 text-blue-200 flex-shrink-0 mt-1" />
                    )}
                    <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
                  </div>

                  {/* Action Buttons */}
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.actions.map((action, actionIndex) => (
                        <button
                          key={actionIndex}
                          onClick={() => window.location.href = action.url}
                          className="block w-full text-left px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs transition-colors border border-blue-200"
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl text-sm shadow-sm">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-gray-600">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={language === 'hi' ? 'अपना प्रश्न लिखें...' : 'Ask me anything about MSME services...'}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                disabled={isLoading || isListening}
              />

              {/* Voice Input Button */}
              {recognition.current && (
                <button
                  onClick={isListening ? stopListening : startListening}
                  disabled={isLoading}
                  className={`p-2 rounded-lg transition-colors ${
                    isListening
                      ? 'bg-red-100 text-red-600 animate-pulse'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                  } disabled:opacity-50`}
                  title={isListening ? 'Stop listening' : 'Voice input'}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>
              )}

              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim() || isLoading || isListening}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>

            {isListening && (
              <div className="mt-2 flex items-center space-x-2 text-xs text-red-600">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>{language === 'hi' ? 'सुन रहा है...' : 'Listening...'}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default GeminiChatWidget;