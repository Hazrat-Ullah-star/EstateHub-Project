import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Search, MessageSquare } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const HomeDashboard2: React.FC = () => {
  const navigate = useNavigate();
  const [recent, setRecent] = useState<Property[]>([]);
  const [avgPrice, setAvgPrice] = useState(0);

  useEffect(() => {
    api.get('/properties', { params: { status: 'LIVE' } })
      .then((res) => {
        const data = res.data as Property[];
        setRecent(data.slice(0, 4));
        if (data.length > 0) {
          setAvgPrice(Math.round(data.reduce((s, p) => s + p.price, 0) / data.length));
        }
      })
      .catch(() => setRecent([]));
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col gap-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Market Dashboard</h1>
          <p className="text-slate-500 text-sm">Live market snapshot</p>
        </div>
        <BarChart3 className="h-8 w-8 text-blue-600" />
      </div>

      <Card className="glass-card flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase font-semibold">Average Listing Price</p>
          <p className="text-3xl font-black text-blue-600">${avgPrice.toLocaleString()}</p>
        </div>
        <Button onClick={() => navigate('/search')}>
          <Search className="h-4 w-4" /> Search
        </Button>
      </Card>

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Recently Listed</h3>
        <div className="flex flex-col gap-3">
          {recent.map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100"
              onClick={() => navigate(`/properties/${p.id}`)}
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">{p.title}</p>
                <div className="mt-1"><Badge variant="info">{p.purpose}</Badge></div>
              </div>
              <p className="font-black text-blue-600">${p.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </Card>

      <Button variant="secondary" onClick={() => navigate('/chat')}>
        <MessageSquare className="h-4 w-4" /> Contact an Agent
      </Button>
    </div>
  );
};

export default HomeDashboard2;
