import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GitCompare, Plus, X } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const PropertyComparisonDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/properties', { params: { status: 'LIVE' } });
        setProperties(res.data.slice(0, 12));
      } catch (err) {
        console.error('Error loading properties:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        alert('Maximum 3 properties for comparison.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleCompare = () => {
    if (selectedIds.length < 2) {
      alert('Select at least 2 properties to compare.');
      return;
    }
    navigate(`/discovery/property-comparison?ids=${selectedIds.join(',')}`);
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
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 w-full flex flex-col gap-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <GitCompare className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Comparison Dashboard</h1>
            <p className="text-slate-500 text-xs mt-0.5">Select up to 3 properties to compare side-by-side.</p>
          </div>
        </div>
        <Button onClick={handleCompare} disabled={selectedIds.length < 2}>
          Compare ({selectedIds.length}/3)
        </Button>
      </div>

      {selectedIds.length > 0 && (
        <Card className="glass-card flex flex-wrap gap-2 items-center">
          <span className="text-xs font-semibold text-slate-600">Selected:</span>
          {selectedIds.map((id) => {
            const p = properties.find((x) => x.id === id);
            return (
              <Badge key={id} variant="info">
                {p?.title?.slice(0, 20) || id}
                <button type="button" onClick={() => toggleSelect(id)}><X className="h-3 w-3" /></button>
              </Badge>
            );
          })}
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((p) => {
          const selected = selectedIds.includes(p.id);
          return (
            <Card key={p.id} hoverable className={`glass-card p-0 overflow-hidden relative ${selected ? 'ring-2 ring-blue-500' : ''}`}>
              <img
                src={p.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400'}
                alt={p.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4 flex flex-col gap-2">
                <h3 className="font-bold text-sm text-slate-900 truncate">{p.title}</h3>
                <p className="text-sm font-black text-blue-600">${p.price.toLocaleString()}</p>
                <Button
                  variant={selected ? 'secondary' : 'primary'}
                  onClick={() => toggleSelect(p.id)}
                  className="w-full text-xs"
                >
                  <Plus className="h-3 w-3" />
                  {selected ? 'Remove' : 'Add to Compare'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default PropertyComparisonDashboard;
