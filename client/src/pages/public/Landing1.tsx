import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, ArrowRight } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Button } from '../../components/Button';

export const Landing1: React.FC = () => {
  const navigate = useNavigate();
  const [count, setCount] = useState(0);

  useEffect(() => {
    api.get('/properties', { params: { status: 'LIVE' } })
      .then((res) => setCount((res.data as Property[]).length))
      .catch(() => setCount(0));
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-20 animate-fade-in">
      <div className="text-center max-w-2xl">
        <Building2 className="h-12 w-12 text-blue-600 mx-auto mb-6" />
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Find Your Perfect Property</h1>
        <p className="text-slate-500 mt-4 text-lg">
          {count > 0 ? `${count}+ live listings` : 'Thousands of listings'} across sale and rent markets.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button onClick={() => navigate('/search')} className="px-8 py-3">
            Start Searching <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="secondary" onClick={() => navigate('/register')}>Create Account</Button>
        </div>
      </div>
    </div>
  );
};

export default Landing1;
