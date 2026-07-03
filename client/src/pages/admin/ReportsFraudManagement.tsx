import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface SupportTicket {
  id: string;
  subject: string;
  description: string;
  status: string;
  createdAt: string;
  user?: { id: string; name: string; email: string; role: string };
}

const statusBadge = (status: string) => {
  switch (status) {
    case 'RESOLVED': return <Badge variant="success">Resolved</Badge>;
    case 'IN_PROGRESS': return <Badge variant="info">In Progress</Badge>;
    case 'CLOSED': return <Badge variant="neutral">Closed</Badge>;
    default: return <Badge variant="warning">Open</Badge>;
  }
};

export const ReportsFraudManagement: React.FC = () => {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const res = await api.get('/support/all');
      setTickets(res.data);
    } catch (err) {
      console.error('Error loading support tickets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    try {
      await api.patch(`/support/${id}/status`, { status });
      await fetchTickets();
    } catch (err) {
      console.error('Status update failed:', err);
    } finally {
      setUpdating(null);
    }
  };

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

  const openCount = tickets.filter((t) => t.status === 'OPEN').length;

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <AlertTriangle className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Reports & Fraud Management</h1>
          <p className="text-slate-500 text-xs mt-0.5">{openCount} open tickets · {tickets.length} total</p>
        </div>
      </div>

      {tickets.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <CheckCircle className="h-12 w-12 text-emerald-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm">No support tickets reported.</p>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id} className="glass-card">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-slate-900 text-sm">{ticket.subject}</h3>
                    {statusBadge(ticket.status)}
                  </div>
                  <p className="text-xs text-slate-600 mb-2">{ticket.description}</p>
                  <div className="flex flex-wrap gap-3 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {new Date(ticket.createdAt).toLocaleString()}
                    </span>
                    {ticket.user && (
                      <span>{ticket.user.name} · {ticket.user.email} · {ticket.user.role}</span>
                    )}
                  </div>
                </div>
                {ticket.status === 'OPEN' && (
                  <div className="flex gap-2 shrink-0">
                    <Button
                      variant="secondary"
                      isLoading={updating === ticket.id}
                      onClick={() => updateStatus(ticket.id, 'IN_PROGRESS')}
                    >
                      Investigate
                    </Button>
                    <Button
                      isLoading={updating === ticket.id}
                      onClick={() => updateStatus(ticket.id, 'RESOLVED')}
                    >
                      Resolve
                    </Button>
                  </div>
                )}
                {ticket.status === 'IN_PROGRESS' && (
                  <Button
                    isLoading={updating === ticket.id}
                    onClick={() => updateStatus(ticket.id, 'RESOLVED')}
                  >
                    Mark Resolved
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportsFraudManagement;
