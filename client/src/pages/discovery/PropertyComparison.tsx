import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { GitCompare, MapPin, Check, X } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';

const COMPARE_FIELDS: { key: keyof Property | 'amenitiesCount'; label: string; format?: (p: Property) => string }[] = [
  { key: 'price', label: 'Price', format: (p) => `$${p.price.toLocaleString()}` },
  { key: 'type', label: 'Type' },
  { key: 'purpose', label: 'Purpose' },
  { key: 'address', label: 'Address' },
  { key: 'amenitiesCount', label: 'Amenities', format: (p) => String(p.amenities?.length || 0) },
  { key: 'status', label: 'Status' },
];

export const PropertyComparison: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const idsParam = searchParams.get('ids') || '';
  const ids = idsParam.split(',').filter(Boolean).slice(0, 3);

  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      if (ids.length === 0) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const results = await Promise.all(
          ids.map((id) => api.get(`/properties/${id}`).then((r) => r.data).catch(() => null))
        );
        setProperties(results.filter(Boolean) as Property[]);
      } catch (err) {
        console.error('Error loading properties for comparison:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [idsParam]);

  const getFieldValue = (property: Property, field: typeof COMPARE_FIELDS[number]) => {
    if (field.format) return field.format(property);
    if (field.key === 'amenitiesCount') return String(property.amenities?.length || 0);
    const val = property[field.key as keyof Property];
    return val != null ? String(val) : '—';
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        <span className="text-sm text-slate-500">Loading comparison...</span>
      </div>
    );
  }

  if (ids.length === 0 || properties.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10">
        <Card className="glass-card text-center py-16">
          <GitCompare className="h-12 w-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 text-sm mb-2">No properties selected for comparison.</p>
          <p className="text-xs text-slate-400 mb-6">
            Add property IDs via query params: ?ids=id1,id2,id3
          </p>
          <Button onClick={() => navigate('/search')}>Browse Properties</Button>
        </Card>
      </div>
    );
  }

  const lowestPrice = Math.min(...properties.map((p) => p.price));

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 w-full flex flex-col gap-8 animate-fade-in">
      <div className="flex items-center gap-3">
        <GitCompare className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Property Comparison</h1>
          <p className="text-slate-500 text-xs mt-0.5">Comparing {properties.length} propert{properties.length === 1 ? 'y' : 'ies'}.</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div
          className="grid gap-4 min-w-fit"
          style={{ gridTemplateColumns: `180px repeat(${properties.length}, minmax(220px, 1fr))` }}
        >
          <div />
          {properties.map((p) => (
            <Card key={p.id} className="glass-card p-4 flex flex-col gap-3">
              <img
                src={p.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=300'}
                alt={p.title}
                className="w-full h-32 rounded-lg object-cover"
              />
              <h3 className="font-bold text-slate-900 text-sm">{p.title}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {p.address}
              </p>
              {p.price === lowestPrice && properties.length > 1 ? (
                <Badge variant="success">Best Price</Badge>
              ) : null}
              <Button onClick={() => navigate(`/properties/${p.id}`)} className="mt-auto">
                View Listing
              </Button>
            </Card>
          ))}

          {COMPARE_FIELDS.map((field) => (
            <React.Fragment key={field.key}>
              <div className="flex items-center font-semibold text-sm text-slate-700 px-2">
                {field.label}
              </div>
              {properties.map((p) => {
                const value = getFieldValue(p, field);
                const isBestPrice = field.key === 'price' && p.price === lowestPrice && properties.length > 1;
                return (
                  <div
                    key={`${p.id}-${field.key}`}
                    className={`flex items-center p-4 rounded-lg text-sm ${
                      isBestPrice
                        ? 'bg-emerald-50 border border-emerald-200/50 font-bold text-emerald-800'
                        : 'bg-slate-50/80 border border-slate-200/50 text-slate-800'
                    }`}
                  >
                    {field.key === 'status' && p.status === 'LIVE' ? (
                      <Check className="h-4 w-4 text-emerald-600 mr-2 shrink-0" />
                    ) : field.key === 'status' && p.status === 'REJECTED' ? (
                      <X className="h-4 w-4 text-red-500 mr-2 shrink-0" />
                    ) : null}
                    {value}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyComparison;
