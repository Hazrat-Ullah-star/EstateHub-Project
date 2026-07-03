import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Calendar, Clock } from 'lucide-react';
import api from '../../services/api/axios';
import { Property } from '@estatehub/shared';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';

export const ScheduleVisit: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedPropertyId = searchParams.get('propertyId') || '';

  const [properties, setProperties] = useState<Property[]>([]);
  const [propertyId, setPropertyId] = useState(preselectedPropertyId);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingProperties, setLoadingProperties] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperties = async () => {
      setLoadingProperties(true);
      try {
        const res = await api.get('/properties');
        setProperties(res.data);
        if (preselectedPropertyId && !propertyId) {
          setPropertyId(preselectedPropertyId);
        }
      } catch (err) {
        console.error('Error loading properties:', err);
      } finally {
        setLoadingProperties(false);
      }
    };
    fetchProperties();
  }, [preselectedPropertyId]);

  const selectedProperty = properties.find((p) => p.id === propertyId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!propertyId || !date || !time) {
      setError('Please select a property, date, and time.');
      return;
    }

    setLoading(true);
    setMessage('');
    setError('');
    try {
      const res = await api.post('/bookings', { propertyId, date, time });
      setMessage(res.data.message || 'Visit scheduled successfully!');
      setTimeout(() => navigate(`/dashboard/bookings/${res.data.booking?.id || ''}`), 1500);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to schedule visit.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl mx-auto">
      <div className="flex items-center gap-3">
        <Calendar className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Schedule a Visit</h1>
          <p className="text-slate-500 text-xs mt-0.5">Book a property tour with an agent.</p>
        </div>
      </div>

      <Card className="glass-card">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="property" className="text-sm font-semibold text-slate-700">
              Select Property
            </label>
            <select
              id="property"
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              disabled={loadingProperties}
              className="form-input px-3.5 py-2.5 text-sm w-full text-slate-800 border-slate-300"
              required
            >
              <option value="">Choose a property...</option>
              {properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} — ${p.price.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          {selectedProperty ? (
            <div className="flex gap-4 p-4 bg-slate-50/80 border border-slate-200/50 rounded-lg">
              <img
                src={selectedProperty.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=200'}
                alt={selectedProperty.title}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <p className="font-bold text-sm text-slate-900">{selectedProperty.title}</p>
                <p className="text-xs text-slate-500">{selectedProperty.address}</p>
              </div>
            </div>
          ) : null}

          <Input
            id="date"
            label="Visit Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            required
          />

          <Input
            id="time"
            label="Visit Time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />

          {message ? (
            <p className="text-sm text-emerald-600 font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" /> {message}
            </p>
          ) : null}
          {error ? <p className="text-sm text-red-500 font-medium">{error}</p> : null}

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={loading} className="flex-1">
              Schedule Visit
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default ScheduleVisit;
