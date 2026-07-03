import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lightbulb, TrendingUp, MapPin } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface AdminStats {
  totalUsers: number;
  activeListings: number;
  pendingListings: number;
  monthlyRevenue: number;
  totalBookings: number;
}

export const InvestmentRecommendations: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/users/admin/stats'),
      api.get('/properties', { params: { purpose: 'SALE', status: 'LIVE' } }),
    ])
      .then(([statsRes, propsRes]) => {
        setStats(statsRes.data);
        const sorted = (propsRes.data as Property[]).sort((a, b) => a.price - b.price);
        setProperties(sorted.slice(0, 4));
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

  const roiEstimate = stats ? ((stats.monthlyRevenue / Math.max(stats.activeListings, 1)) * 12 / 100000 * 100).toFixed(1) : '0';

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in">
      <div className="flex items-center gap-3">
        <Lightbulb className="h-7 w-7 text-amber-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Investment Recommendations</h1>
          <p className="text-slate-500 text-xs mt-0.5">Curated opportunities based on platform data</p>
        </div>
      </div>

      <Card className="glass-card flex items-center gap-4">
        <TrendingUp className="h-8 w-8 text-emerald-600" />
        <div>
          <p className="text-sm font-semibold text-slate-900">Estimated Platform ROI</p>
          <p className="text-2xl font-black text-emerald-600">{roiEstimate}%</p>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {properties.map((p) => (
          <Card key={p.id} hoverable className="glass-card cursor-pointer" onClick={() => navigate(`/properties/${p.id}`)}>
            <div className="flex gap-4">
              <img src={p.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=120'} alt={p.title} className="w-24 h-24 rounded-lg object-cover" />
              <div>
                <div className="mb-1"><Badge variant="success">Value Pick</Badge></div>
                <p className="font-bold text-sm text-slate-900">{p.title}</p>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><MapPin className="h-3 w-3" /> {p.address}</p>
                <p className="text-lg font-black text-blue-600 mt-1">${p.price.toLocaleString()}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button variant="secondary" onClick={() => navigate('/search')}>View All Listings</Button>
    </div>
  );
};

export default InvestmentRecommendations;
