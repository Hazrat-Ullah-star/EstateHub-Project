import React, { useEffect, useState } from 'react';
import { ListChecks, Clock } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

export const ListingApprovalQueue: React.FC = () => {
  const { user } = useAuthStore();
  const [pending, setPending] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;
      setLoading(true);
      try {
        const res = await api.get('/properties', { params: { status: 'PENDING' } });
        setPending((res.data as Property[]).filter((p) => p.agentId === user.id));
      } catch (err) {
        console.error('Error loading approval queue:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user?.id]);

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
        <ListChecks className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Listing Approval Queue</h1>
          <p className="text-slate-500 text-xs mt-0.5">Your listings awaiting admin approval</p>
        </div>
      </div>

      {pending.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <Clock className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm">No pending listings in the queue.</p>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {pending.map((prop) => (
            <Card key={prop.id} className="glass-card flex items-center gap-4">
              <img
                src={prop.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=120'}
                alt={prop.title}
                className="w-20 h-20 rounded-lg object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 text-sm truncate">{prop.title}</h3>
                <p className="text-xs text-slate-500 truncate">{prop.address}</p>
                <p className="text-sm font-extrabold text-blue-600 mt-1">${prop.price.toLocaleString()}</p>
              </div>
              <Badge variant="warning">Pending Review</Badge>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingApprovalQueue;
