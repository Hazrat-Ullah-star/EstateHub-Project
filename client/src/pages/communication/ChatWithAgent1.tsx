import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Headphones, MessageCircle } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const ChatWithAgent1: React.FC = () => {
  const navigate = useNavigate();
  const [agents, setAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/users');
        setAgents(res.data.filter((u: any) => u.role === 'AGENT').slice(0, 6));
      } catch (err) {
        console.error('Error loading agents:', err);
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
      <div className="flex items-center gap-3">
        <Headphones className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Chat with an Agent</h1>
          <p className="text-slate-500 text-xs mt-0.5">Connect with verified EstateHub agents.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.length === 0 ? (
          <Card className="glass-card text-center py-12 md:col-span-2">
            <p className="text-slate-500 text-sm">No agents available right now.</p>
          </Card>
        ) : (
          agents.map((agent) => (
            <Card key={agent.id} className="glass-card flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {agent.name?.[0] || 'A'}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{agent.name}</p>
                  <Badge variant="info">Agent</Badge>
                </div>
              </div>
              <p className="text-xs text-slate-500 truncate">{agent.email}</p>
              <Button
                onClick={() => navigate('/chat', { state: { recipientId: agent.id } })}
                className="w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Start Chat
              </Button>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default ChatWithAgent1;
