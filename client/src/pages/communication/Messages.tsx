import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Users, ArrowRight } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const Messages: React.FC = () => {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/chat/conversations');
        setConversations(res.data);
      } catch (err) {
        console.error('Error loading conversations:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MessageSquare className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Messages</h1>
            <p className="text-slate-500 text-xs mt-0.5">{conversations.length} conversations</p>
          </div>
        </div>
        <Button onClick={() => navigate('/chat')}>Open Chat</Button>
      </div>

      {conversations.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <Users className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm mb-4">No conversations yet. Contact an agent from a property listing.</p>
          <Button onClick={() => navigate('/search')}>Browse Properties</Button>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {conversations.map((convo) => (
            <Card
              key={convo.id}
              hoverable
              className="glass-card flex items-center justify-between cursor-pointer"
              onClick={() => navigate('/chat', { state: { recipientId: convo.otherParticipant?.id } })}
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                  {convo.otherParticipant?.name?.[0] || '?'}
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900">{convo.otherParticipant?.name || 'Unknown'}</p>
                  <p className="text-xs text-slate-500 truncate max-w-xs">
                    {convo.lastMessage?.content || 'Start a conversation'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {convo.unreadCount > 0 && <Badge variant="info">{convo.unreadCount}</Badge>}
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Messages;
