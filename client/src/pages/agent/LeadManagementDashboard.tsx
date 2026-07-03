import React, { useEffect, useState } from 'react';
import { Users, CheckCircle, XCircle, Mail, Phone } from 'lucide-react';
import api from '../../services/api/axios';
import { Booking, Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface Lead extends Booking {
  property: Property;
  user?: { id: string; name: string; email: string; phone?: string };
}

const statusBadge = (status: string) => {
  switch (status) {
    case 'CONFIRMED': return <Badge variant="success">Confirmed</Badge>;
    case 'CANCELLED': return <Badge variant="danger">Cancelled</Badge>;
    case 'COMPLETED': return <Badge variant="neutral">Completed</Badge>;
    default: return <Badge variant="warning">Pending</Badge>;
  }
};

export const LeadManagementDashboard: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await api.get('/bookings');
      setLeads(res.data);
    } catch (err) {
      console.error('Error loading leads:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      await fetchLeads();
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

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Users className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Lead Management</h1>
          <p className="text-slate-500 text-xs mt-0.5">{leads.length} booking inquiries from prospects</p>
        </div>
      </div>

      {leads.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <Users className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm">No leads yet.</p>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {leads.map((lead) => (
            <Card key={lead.id} className="glass-card">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-slate-900 text-sm">{lead.property?.title}</h3>
                    {statusBadge(lead.status)}
                  </div>
                  <p className="text-xs text-slate-500">
                    Visit: {lead.date} at {lead.time}
                  </p>
                  {lead.user && (
                    <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-600">
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {lead.user.name}</span>
                      <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> {lead.user.email}</span>
                      {lead.user.phone && (
                        <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> {lead.user.phone}</span>
                      )}
                    </div>
                  )}
                </div>
                {lead.status === 'PENDING' && (
                  <div className="flex gap-2 shrink-0">
                    <Button
                      variant="secondary"
                      isLoading={updating === lead.id}
                      onClick={() => updateStatus(lead.id, 'CONFIRMED')}
                      className="text-emerald-600"
                    >
                      <CheckCircle className="h-4 w-4" /> Confirm
                    </Button>
                    <Button
                      variant="danger"
                      isLoading={updating === lead.id}
                      onClick={() => updateStatus(lead.id, 'CANCELLED')}
                    >
                      <XCircle className="h-4 w-4" /> Decline
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeadManagementDashboard;
