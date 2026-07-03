import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Plus, Pencil, Trash2 } from 'lucide-react';
import api from '../../services/api/axios';
import { useAuthStore } from '../../store/authStore';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

const statusBadge = (status: string) => {
  switch (status) {
    case 'LIVE': return <Badge variant="success">Live</Badge>;
    case 'PENDING': return <Badge variant="warning">Pending</Badge>;
    case 'REJECTED': return <Badge variant="danger">Rejected</Badge>;
    default: return <Badge variant="neutral">{status}</Badge>;
  }
};

export const MyListings: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [listings, setListings] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchListings = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const statuses = ['LIVE', 'PENDING', 'REJECTED', 'DRAFT'];
      const results = await Promise.all(
        statuses.map((status) => api.get('/properties', { params: { status } }))
      );
      const all = results.flatMap((r) => r.data as Property[]);
      if (user.role === 'ADMIN') {
        setListings(all);
      } else {
        setListings(all.filter((p) => p.agentId === user.id));
      }
    } catch (err) {
      console.error('Error loading listings:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id, user?.role]);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this listing permanently?')) return;
    setDeleting(id);
    try {
      await api.delete(`/properties/${id}`);
      setListings((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete listing.');
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading listings...</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Home className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">My Listings</h1>
            <p className="text-slate-500 text-xs mt-0.5">{listings.length} properties in your portfolio</p>
          </div>
        </div>
        <Button onClick={() => navigate('/dashboard/agent/create')}>
          <Plus className="h-4 w-4" /> Create Listing
        </Button>
      </div>

      {listings.length === 0 ? (
        <Card className="glass-card text-center py-16">
          <Home className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm mb-4">You have no listings yet.</p>
          <Button onClick={() => navigate('/dashboard/agent/create')}>Create Your First Listing</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {listings.map((prop) => (
            <Card key={prop.id} className="glass-card flex flex-col gap-4">
              <div className="flex gap-4">
                <img
                  src={prop.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=200'}
                  alt={prop.title}
                  className="w-24 h-24 rounded-lg object-cover shrink-0"
                />
                <div className="flex flex-col gap-1 min-w-0 flex-1">
                  <h3 className="font-bold text-slate-900 text-sm truncate">{prop.title}</h3>
                  <p className="text-xs text-slate-500 truncate">{prop.address}</p>
                  <p className="text-sm font-extrabold text-blue-600 mt-1">
                    ${prop.price.toLocaleString()}{prop.purpose === 'RENT' ? '/mo' : ''}
                  </p>
                  <div className="mt-1">{statusBadge(prop.status)}</div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => navigate(`/dashboard/agent/create?edit=${prop.id}`)}
                >
                  <Pencil className="h-4 w-4" /> Edit
                </Button>
                <Button
                  variant="danger"
                  className="flex-1"
                  isLoading={deleting === prop.id}
                  onClick={() => handleDelete(prop.id)}
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListings;
