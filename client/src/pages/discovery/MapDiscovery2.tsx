import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Map, MapPin, Layers } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

export const MapDiscovery2: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [purposeFilter, setPurposeFilter] = useState<'ALL' | 'SALE' | 'RENT'>('ALL');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = purposeFilter !== 'ALL' ? { purpose: purposeFilter } : {};
        const res = await api.get('/properties', { params });
        setProperties(res.data);
        if (res.data.length > 0) setSelectedId(res.data[0].id);
      } catch (err) {
        console.error('Error loading properties:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [purposeFilter]);

  const selected = properties.find((p) => p.id === selectedId);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading map explorer...</span>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 w-full flex flex-col gap-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Layers className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Map Explorer</h1>
            <p className="text-slate-500 text-xs mt-0.5">{properties.length} properties · filter by purpose</p>
          </div>
        </div>
        <div className="flex gap-2">
          {(['ALL', 'SALE', 'RENT'] as const).map((p) => (
            <Button
              key={p}
              variant={purposeFilter === p ? 'primary' : 'secondary'}
              onClick={() => setPurposeFilter(p)}
              className="text-xs px-3"
            >
              {p === 'ALL' ? 'All' : p === 'SALE' ? 'For Sale' : 'For Rent'}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card lg:col-span-1 max-h-[600px] overflow-y-auto flex flex-col gap-3">
          {properties.length === 0 ? (
            <p className="text-slate-500 text-sm text-center py-8">No properties match this filter.</p>
          ) : (
            properties.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`text-left p-3 rounded-lg border transition ${
                  selectedId === p.id ? 'border-blue-500 bg-blue-50/50' : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                <p className="font-bold text-sm text-slate-900 truncate">{p.title}</p>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                  <MapPin className="h-3 w-3" /> {p.address}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="info">{p.purpose}</Badge>
                  <span className="text-sm font-black text-blue-600">${p.price.toLocaleString()}</span>
                </div>
              </button>
            ))
          )}
        </Card>

        <Card className="glass-card lg:col-span-2 p-0 overflow-hidden min-h-[400px] relative">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-slate-100 flex flex-col items-center justify-center">
            <Map className="h-16 w-16 text-indigo-300 mb-4" />
            <p className="text-slate-500 text-sm font-medium">Regional property map</p>
          </div>
          {properties.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`absolute w-4 h-4 rounded-full border-2 border-white shadow transition ${
                selectedId === p.id ? 'bg-indigo-600 scale-125' : 'bg-indigo-400 hover:bg-indigo-500'
              }`}
              style={{
                left: `${15 + ((p.longitude + 180) / 360) * 70}%`,
                top: `${15 + ((90 - p.latitude) / 180) * 70}%`,
              }}
              title={p.title}
            />
          ))}
          {selected && (
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur border-t border-slate-200/50 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-bold text-sm text-slate-900 truncate">{selected.title}</p>
                <p className="text-xs text-slate-500">
                  {selected.latitude.toFixed(4)}, {selected.longitude.toFixed(4)}
                </p>
              </div>
              <Button onClick={() => navigate(`/properties/${selected.id}`)} className="shrink-0">
                View Property
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default MapDiscovery2;
