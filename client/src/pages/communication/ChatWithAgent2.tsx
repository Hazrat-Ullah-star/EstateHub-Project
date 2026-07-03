import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Send } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const ChatWithAgent2: React.FC = () => {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/chat/conversations');
        setConversations(res.data);
      } catch (err) {
        console.error('Error loading chat:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const recentAgent = conversations.find((c) => c.otherParticipant?.role === 'AGENT');

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl mx-auto">
      <div className="flex items-center gap-3">
        <Bot className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Agent Assistant</h1>
          <p className="text-slate-500 text-xs mt-0.5">Quick access to your agent conversations.</p>
        </div>
      </div>

      <Card className="glass-card text-center py-10">
        {loading ? (
          <svg className="animate-spin h-8 w-8 text-blue-600 mx-auto" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : recentAgent ? (
          <>
            <p className="text-sm text-slate-600 mb-2">Continue chatting with</p>
            <p className="text-lg font-bold text-slate-900 mb-4">{recentAgent.otherParticipant?.name}</p>
            <Button
              onClick={() => navigate('/chat', { state: { recipientId: recentAgent.otherParticipant?.id } })}
            >
              <Send className="h-4 w-4" />
              Resume Conversation
            </Button>
          </>
        ) : (
          <>
            <p className="text-slate-500 text-sm mb-4">No active agent chats. Find an agent to get started.</p>
            <Button onClick={() => navigate('/search')}>Find Properties</Button>
          </>
        )}
      </Card>

      <Button variant="secondary" onClick={() => navigate('/chat')} className="w-full">
        Open Full Chat Inbox
      </Button>
    </div>
  );
};

export default ChatWithAgent2;
