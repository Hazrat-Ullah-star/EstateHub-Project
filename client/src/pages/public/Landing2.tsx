import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, TrendingUp, Shield } from 'lucide-react';
import api from '../../services/api/axios';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';

export const Landing2: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ listings: 0, users: 0 });

  useEffect(() => {
    Promise.all([
      api.get('/properties').catch(() => ({ data: [] })),
      api.get('/users').catch(() => ({ data: [] })),
    ]).then(([props, users]) => {
      setStats({ listings: props.data.length, users: users.data.length });
    });
  }, []);

  const features = [
    { icon: Home, title: 'Smart Search', desc: 'AI-powered property discovery' },
    { icon: TrendingUp, title: 'Market Insights', desc: 'Real-time pricing trends' },
    { icon: Shield, title: 'Secure Deals', desc: 'End-to-end transaction security' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 flex flex-col gap-12 animate-fade-in">
      <div className="text-center">
        <h1 className="text-3xl font-black text-slate-900">EstateHub Premium</h1>
        <p className="text-slate-500 mt-2">The modern way to buy, sell, and rent property.</p>
        <div className="flex justify-center gap-8 mt-6">
          <div><p className="text-2xl font-black text-blue-600">{stats.listings}</p><p className="text-xs text-slate-500">Listings</p></div>
          <div><p className="text-2xl font-black text-blue-600">{stats.users}</p><p className="text-xs text-slate-500">Users</p></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map(({ icon: Icon, title, desc }) => (
          <Card key={title} className="glass-card text-center py-8">
            <Icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-bold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-500 mt-1">{desc}</p>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Button onClick={() => navigate('/search')} className="px-10">Explore Marketplace</Button>
      </div>
    </div>
  );
};

export default Landing2;
