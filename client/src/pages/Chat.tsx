import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Send, User as UserIcon, MessageSquare } from 'lucide-react';
import api from '../services/api/axios';
import socketService from '../services/socket';
import { ChatMessage } from '@estatehub/shared';
import { useAuthStore } from '../store/authStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';


const Chat: React.FC = () => {
  const { user } = useAuthStore();
  const location = useLocation();
  const recipientId = location.state?.recipientId;

  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConvo, setSelectedConvo] = useState<any | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  
  // Real-time states
  const [isTyping, setIsTyping] = useState(false);
  const [otherUserTyping, setOtherUserTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Fetch conversations list
  const loadConversations = async (selectRecipientId?: string) => {
    try {
      const response = await api.get('/chat/conversations');
      setConversations(response.data);

      if (selectRecipientId) {
        // Find if conversation already exists
        const existing = response.data.find(
          (c: any) => c.otherParticipant?.id === selectRecipientId
        );
        if (existing) {
          setSelectedConvo(existing);
        } else {
          // Create a temp conversation mockup to start chatting
          const userRes = await api.get(`/users`); // helper user search
          const otherUserObj = userRes.data.find((u: any) => u.id === selectRecipientId);
          if (otherUserObj) {
            const tempConvo = {
              id: [user?.id, selectRecipientId].sort().join('-'),
              otherParticipant: otherUserObj,
              temp: true,
            };
            setSelectedConvo(tempConvo);
            setConversations((prev) => [tempConvo, ...prev]);
          }
        }
      } else if (response.data.length > 0 && !selectedConvo) {
        setSelectedConvo(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching conversations:', error);
    }
  };

  // Connect socket and load inbox
  useEffect(() => {
    if (user) {
      socketService.connect(user.id);
      loadConversations(recipientId || undefined);
    }
  }, [user, recipientId]);

  // Handle active conversation load
  useEffect(() => {
    if (!selectedConvo || !user) return;

    // Join room
    socketService.joinConversation(selectedConvo.id);
    
    // Clear typing indicator
    setOtherUserTyping(false);

    if (selectedConvo.temp) {
      setMessages([]);
      return;
    }

    // Load message history
    const loadMessages = async () => {
      try {
        const response = await api.get(`/chat/conversations/${selectedConvo.id}/messages`);
        setMessages(response.data);
      } catch (err) {
        console.error('Error loading messages:', err);
      }
    };
    loadMessages();
  }, [selectedConvo, user]);

  // Hook real-time event notifications
  useEffect(() => {
    if (!user) return;

    socketService.onMessageReceived((msg: ChatMessage) => {
      if (selectedConvo && msg.conversationId === selectedConvo.id) {
        setMessages((prev) => [...prev, msg]);
      }
      // Refresh list to update last messages
      loadConversations();
    });

    socketService.onTypingReceived((data: { userId: string; isTyping: boolean; conversationId: string }) => {
      if (selectedConvo && data.conversationId === selectedConvo.id && data.userId !== user.id) {
        setOtherUserTyping(data.isTyping);
      }
    });

    socketService.onOnlineStatusReceived((data: { userId: string; status: 'online' | 'offline' }) => {
      if (data.status === 'online') {
        setOnlineUsers((prev) => [...prev, data.userId]);
      } else {
        setOnlineUsers((prev) => prev.filter((id) => id !== data.userId));
      }
    });

    return () => {
      socketService.off('receive_message');
      socketService.off('typing');
      socketService.off('user_online_status');
    };
  }, [selectedConvo, user]);

  // Scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, otherUserTyping]);

  // Send input trigger
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || !selectedConvo || !user) return;

    try {
      const recipientId = selectedConvo.otherParticipant.id;
      
      // Post request
      const response = await api.post('/chat/message', {
        recipientId,
        message: inputValue,
      });

      const newMsg = response.data;
      
      // Dispatch via websocket
      socketService.sendMessage({
        ...newMsg,
        recipientId,
      });

      // Clear local typing state
      if (isTyping) {
        socketService.sendTyping(selectedConvo.id, user.id, false);
        setIsTyping(false);
      }

      setInputValue('');
      setMessages((prev) => [...prev, newMsg]);

      // Remove temp state if list updates
      if (selectedConvo.temp) {
        selectedConvo.temp = false;
      }
      loadConversations();
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    
    if (!selectedConvo || !user) return;

    if (!isTyping && e.target.value.trim().length > 0) {
      setIsTyping(true);
      socketService.sendTyping(selectedConvo.id, user.id, true);
    } else if (isTyping && e.target.value.trim().length === 0) {
      setIsTyping(false);
      socketService.sendTyping(selectedConvo.id, user.id, false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 w-full h-[80vh] flex gap-8 animate-fade-in">
      {/* Active conversations Sidebar */}
      <Card className="w-[300px] h-full flex flex-col p-4 shrink-0 glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
          <MessageSquare className="h-4.5 w-4.5 text-blue-600" />
          Conversations
        </h3>
        
        <div className="flex-1 overflow-y-auto flex flex-col gap-2">
          {conversations.map((c) => {
            const isSelected = selectedConvo?.id === c.id;
            const isOnline = onlineUsers.includes(c.otherParticipant?.id || '');
            return (
              <div
                key={c.id}
                onClick={() => setSelectedConvo(c)}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
                  isSelected ? 'bg-blue-50 border border-blue-200/50 text-blue-700' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 overflow-hidden">
                    {c.otherParticipant?.profileImage ? (
                      <img src={c.otherParticipant.profileImage} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <UserIcon className="h-5 w-5 text-slate-400" />
                    )}
                  </div>
                  {isOnline && (
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-900 text-xs truncate capitalize">{c.otherParticipant?.name}</h4>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5">
                    {c.lastMessage?.message || 'Started a conversation...'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Main Messages Workspace */}
      <Card className="flex-1 h-full flex flex-col p-0 overflow-hidden glass-card">
        {selectedConvo ? (
          <>
            {/* Conversation Header */}
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 overflow-hidden">
                {selectedConvo.otherParticipant?.profileImage ? (
                  <img src={selectedConvo.otherParticipant.profileImage} alt="" className="h-full w-full object-cover" />
                ) : (
                  <UserIcon className="h-5 w-5 text-slate-400" />
                )}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm capitalize">{selectedConvo.otherParticipant?.name}</h4>
                <span className="text-[10px] text-slate-400 font-semibold uppercase">{selectedConvo.otherParticipant?.role}</span>
              </div>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 p-6 overflow-y-auto bg-slate-50/30 flex flex-col gap-4">
              {messages.map((m) => {
                const isMe = m.senderId === user?.id;
                return (
                  <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[70%] p-3.5 rounded-xl text-xs leading-relaxed ${
                        isMe
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-white text-slate-800 border border-slate-200/50 rounded-tl-none shadow-sm'
                      }`}
                    >
                      {m.message}
                    </div>
                  </div>
                );
              })}

              {/* Typing loader */}
              {otherUserTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-slate-400 border border-slate-200/50 px-4 py-2.5 rounded-xl rounded-tl-none flex items-center gap-1">
                    <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input form */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 flex items-center gap-3">
              <input
                type="text"
                placeholder="Type your message..."
                value={inputValue}
                onChange={handleInputChange}
                className="form-input flex-1 px-4 py-3 text-xs"
              />
              <Button type="submit" className="px-5 py-3 shadow-primary-glow min-w-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 gap-3">
            <MessageSquare className="h-12 w-12 text-slate-300" />
            <span>Select or start a conversation from the list to begin chatting.</span>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Chat;
