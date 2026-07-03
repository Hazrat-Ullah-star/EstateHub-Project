import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Map, MapPin, List } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

export const MapDiscovery1: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<'split' | 'list' | 'map'>('split');

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const res = await api.get('/properties');
        setProperties(res.data);
        if (res.data.length > 0) {
          setSelectedId(res.data[0].id);
        }
      } catch (err) {
        console.error('Error loading properties:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  const selected = properties.find((p) => p.id === selectedId);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading map data...</span>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 w-full flex flex-col gap-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Map className="h-7 w-7 text-blue-600" />
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">Map Discovery</h1>
            <p className="text-slate-500 text-xs mt-0.5">{properties.length} properties on map.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant={view === 'list' ? 'primary' : 'secondary'}
            onClick={() => setView('list')}
            className="px-3"
          >
            <List className="h-4 w-4" />
          </Button>
          <Button
            variant={view === 'map' ? 'primary' : 'secondary'}
            onClick={() => setView('map')}
            className="px-3"
          >
            <Map className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div
        className={`grid gap-6 ${
          view === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {view !== 'map' && (
          <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto">
            {properties.length === 0 ? (
              <Card className="glass-card text-center py-12">
                <p className="text-slate-500 text-sm">No properties found.</p>
              </Card>
            ) : (
              properties.map((p) => (
                <Card
                  key={p.id}
                  hoverable
                  className={`glass-card flex gap-4 cursor-pointer transition ${
                    selectedId === p.id ? 'ring-2 ring-blue-500/50' : ''
                  }`}
                  onClick={() => setSelectedId(p.id)}
                >
                  <img
                    src={p.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=200'}
                    alt={p.title}
                    className="w-24 h-24 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    <h3 className="font-bold text-slate-900 text-sm truncate">{p.title}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 truncate">
                      <MapPin className="h-3 w-3 shrink-0" /> {p.address}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="info">{p.purpose}</Badge>
                      <span className="text-sm font-black text-blue-600">${p.price.toLocaleString()}</span>
                    </div>
                    <Button
                      className="mt-2 w-fit text-xs py-1.5 px-3"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/properties/${p.id}`);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}

        {view !== 'list' && (
          <Card className="glass-card p-0 overflow-hidden min-h-[400px] lg:min-h-[600px] relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100 flex flex-col items-center justify-center">
              <Map className="h-16 w-16 text-blue-300 mb-4" />
              <p className="text-slate-500 text-sm font-medium">Interactive map coming soon</p>
              <p className="text-xs text-slate-400 mt-1">Showing property coordinates below</p>
            </div>

            {selected ? (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur border-t border-slate-200/50">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-slate-900 truncate">{selected.title}</p>
                    <p className="text-xs text-slate-500">
                      {selected.latitude.toFixed(4)}, {selected.longitude.toFixed(4)}
                    </p>
                  </div>
                  <Button onClick={() => navigate(`/properties/${selected.id}`)} className="shrink-0">
                    View
                  </Button>
                </div>
              </div>
            ) : null}

            {properties.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`absolute w-3 h-3 rounded-full border-2 border-white shadow transition ${
                  selectedId === p.id ? 'bg-blue-600 scale-125' : 'bg-blue-400 hover:bg-blue-500'
                }`}
                style={{
                  left: `${20 + ((p.longitude + 180) / 360) * 60}%`,
                  top: `${20 + ((90 - p.latitude) / 180) * 60}%`,
                }}
                title={p.title}
              />
            ))}
          </Card>
        )}
      </div>
    </div>
  );
};

export default MapDiscovery1;
