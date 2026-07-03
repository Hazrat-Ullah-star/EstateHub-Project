import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Grid3X3, Building, Landmark, TreePine, Home } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const CATEGORIES = [
  { name: 'Apartment', icon: Building, type: 'Apartment' },
  { name: 'Villa', icon: Landmark, type: 'Villa' },
  { name: 'House', icon: Home, type: 'House' },
  { name: 'Land', icon: TreePine, type: 'Land' },
];

export const ExploreCategories: React.FC = () => {
  const navigate = useNavigate();
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    api.get('/properties')
      .then((res) => {
        const tally: Record<string, number> = {};
        res.data.forEach((p: { type: string }) => {
          tally[p.type] = (tally[p.type] || 0) + 1;
        });
        setCounts(tally);
      })
      .catch(() => setCounts({}));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-8 animate-fade-in">
      <div className="flex items-center gap-3">
        <Grid3X3 className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Explore Categories</h1>
          <p className="text-slate-500 text-xs mt-0.5">Browse properties by type.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {CATEGORIES.map(({ name, icon: Icon, type }) => (
          <Card
            key={type}
            hoverable
            className="glass-card flex items-center gap-4 cursor-pointer"
            onClick={() => navigate(`/search?type=${type}`)}
          >
            <div className="h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center">
              <Icon className="h-7 w-7 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-slate-900">{name}</p>
              <p className="text-xs text-slate-500">{counts[type] || 0} listings</p>
            </div>
            <Button variant="secondary" className="text-xs px-3">Browse</Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ExploreCategories;
