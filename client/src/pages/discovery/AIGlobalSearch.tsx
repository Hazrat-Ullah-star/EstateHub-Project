import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Search, MapPin } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const AIGlobalSearch: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await api.get('/properties', { params: { search: query.trim() } });
      setResults(res.data);
    } catch (err) {
      console.error('Search error:', err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = ['luxury villa', 'pool apartment', 'downtown rent', 'waterfront'];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 w-full flex flex-col gap-8 animate-fade-in">
      <div className="flex items-center gap-3">
        <Sparkles className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">AI Global Search</h1>
          <p className="text-slate-500 text-xs mt-0.5">Smart property discovery powered by semantic search.</p>
        </div>
      </div>

      <Card className="glass-card">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              className="form-input w-full pl-10 py-3 text-sm"
              placeholder="Describe your dream property..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button type="submit" isLoading={loading}>Search</Button>
        </form>
        <div className="flex flex-wrap gap-2 mt-4">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => { setQuery(s); }}
              className="text-xs px-3 py-1.5 bg-slate-100 rounded-full text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition"
            >
              {s}
            </button>
          ))}
        </div>
      </Card>

      {searched && !loading && (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-slate-500">{results.length} results for &quot;{query}&quot;</p>
          {results.length === 0 ? (
            <Card className="glass-card text-center py-12">
              <p className="text-slate-500 text-sm">No properties found. Try different keywords.</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {results.map((p) => (
                <Card key={p.id} hoverable className="glass-card flex gap-4 cursor-pointer" onClick={() => navigate(`/properties/${p.id}`)}>
                  <img
                    src={p.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=200'}
                    alt={p.title}
                    className="w-28 h-28 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-sm text-slate-900 truncate">{p.title}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" /> {p.address}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="info">{p.purpose}</Badge>
                      <span className="text-sm font-black text-blue-600">${p.price.toLocaleString()}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIGlobalSearch;
