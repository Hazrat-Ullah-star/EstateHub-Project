import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Send, TrendingUp } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Badge } from '../../components/Badge';

export const PropertyOfferNegotiation: React.FC = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [offerAmount, setOfferAmount] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/properties', { params: { purpose: 'SALE', status: 'LIVE' } });
        setProperties(res.data.slice(0, 10));
        if (res.data.length > 0) setSelectedId(res.data[0].id);
      } catch (err) {
        console.error('Error loading properties:', err);
      }
    };
    load();
  }, []);

  const selected = properties.find((p) => p.id === selectedId);
  const listPrice = selected?.price || 0;
  const offerNum = parseFloat(offerAmount) || 0;
  const diffPercent = listPrice > 0 ? (((offerNum - listPrice) / listPrice) * 100).toFixed(1) : '0';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !offerAmount) return;
    setSubmitting(true);
    setResult('');
    try {
      await api.post('/bookings', {
        propertyId: selectedId,
        date: new Date().toISOString().split('T')[0],
        time: '10:00',
        notes: `Offer: $${offerNum.toLocaleString()} — ${message}`,
      });
      setResult('Offer submitted! The agent will review and respond.');
      setOfferAmount('');
      setMessage('');
    } catch (err: any) {
      setResult(err.response?.data?.message || 'Failed to submit offer.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl mx-auto">
      <div className="flex items-center gap-3">
        <DollarSign className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Offer Negotiation</h1>
          <p className="text-slate-500 text-xs mt-0.5">Submit and track property offers.</p>
        </div>
      </div>

      <Card className="glass-card">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">Select Property</label>
            <select
              className="form-input px-3.5 py-2.5 text-xs"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
            >
              {properties.map((p) => (
                <option key={p.id} value={p.id}>{p.title} — ${p.price.toLocaleString()}</option>
              ))}
            </select>
          </div>

          {selected && (
            <div className="p-3 bg-slate-50 rounded-lg flex items-center justify-between">
              <span className="text-sm text-slate-600">List Price</span>
              <span className="font-bold text-slate-900">${listPrice.toLocaleString()}</span>
            </div>
          )}

          <Input
            id="offerAmount"
            label="Your Offer ($)"
            type="number"
            min="0"
            value={offerAmount}
            onChange={(e) => setOfferAmount(e.target.value)}
            required
          />

          {offerNum > 0 && listPrice > 0 && (
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              <Badge variant={offerNum >= listPrice ? 'success' : 'warning'}>
                {offerNum >= listPrice ? '+' : ''}{diffPercent}% vs list price
              </Badge>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">Message to Agent</label>
            <textarea
              className="form-input px-3.5 py-2.5 text-xs min-h-[80px]"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Optional terms or conditions..."
            />
          </div>

          <Button type="submit" isLoading={submitting}>
            <Send className="h-4 w-4" />
            Submit Offer
          </Button>
          {result && <p className="text-sm text-emerald-600">{result}</p>}
        </form>
      </Card>

      <Button variant="secondary" onClick={() => navigate('/search')}>Browse More Properties</Button>
    </div>
  );
};

export default PropertyOfferNegotiation;
