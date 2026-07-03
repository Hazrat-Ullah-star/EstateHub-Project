import React, { useEffect, useState } from 'react';
import { Tag, Home, TrendingDown, TrendingUp } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const PricingIntelligence: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [stats, setStats] = useState<{ avg: number; min: number; max: number; median: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/properties', { params: { status: 'LIVE' } }),
      api.get('/users/admin/stats').catch(() => ({ data: null })),
    ])
      .then(([propsRes]) => {
        const data = propsRes.data as Property[];
        setProperties(data);
        if (data.length > 0) {
          const prices = data.map((p) => p.price).sort((a, b) => a - b);
          setStats({
            avg: Math.round(prices.reduce((s, p) => s + p, 0) / prices.length),
            min: prices[0],
            max: prices[prices.length - 1],
            median: prices[Math.floor(prices.length / 2)],
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  const byType: Record<string, number[]> = {};
  properties.forEach((p) => {
    if (!byType[p.type]) byType[p.type] = [];
    byType[p.type].push(p.price);
  });

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Tag className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Pricing Intelligence</h1>
          <p className="text-slate-500 text-xs mt-0.5">Market pricing analytics across {properties.length} listings</p>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Average', value: stats.avg, icon: Home },
            { label: 'Median', value: stats.median, icon: Tag },
            { label: 'Minimum', value: stats.min, icon: TrendingDown },
            { label: 'Maximum', value: stats.max, icon: TrendingUp },
          ].map(({ label, value, icon: Icon }) => (
            <Card key={label} className="glass-card p-5 text-center">
              <Icon className="h-5 w-5 text-blue-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400 uppercase">{label}</p>
              <p className="text-xl font-black text-slate-900">${value.toLocaleString()}</p>
            </Card>
          ))}
        </div>
      )}

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Price by Property Type</h3>
        <div className="flex flex-col gap-3">
          {Object.entries(byType).map(([type, prices]) => {
            const avg = Math.round(prices.reduce((s, p) => s + p, 0) / prices.length);
            return (
              <div key={type} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Badge variant="info">{type}</Badge>
                  <span className="text-xs text-slate-500">{prices.length} listings</span>
                </div>
                <span className="font-bold text-slate-900">${avg.toLocaleString()} avg</span>
              </div>
            );
          })}
        </div>
        <Button variant="secondary" className="mt-4" onClick={() => window.location.reload()}>Refresh Pricing</Button>
      </Card>
    </div>
  );
};

export default PricingIntelligence;
