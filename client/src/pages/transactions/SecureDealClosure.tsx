import React, { useEffect, useState } from 'react';
import { Handshake, CheckCircle, Circle } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

const CLOSURE_STEPS = [
  { id: 'offer', label: 'Offer Accepted' },
  { id: 'inspection', label: 'Inspection Complete' },
  { id: 'financing', label: 'Financing Approved' },
  { id: 'closing', label: 'Closing Documents Signed' },
  { id: 'transfer', label: 'Title Transfer' },
];

export const SecureDealClosure: React.FC = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [completedSteps, setCompletedSteps] = useState<string[]>(['offer']);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/bookings');
        setBookings(res.data.filter((b: any) => b.status === 'CONFIRMED'));
        if (res.data.some((b: any) => b.status === 'COMPLETED')) {
          setCompletedSteps(CLOSURE_STEPS.map((s) => s.id));
        }
      } catch (err) {
        console.error('Error loading deals:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const advanceStep = () => {
    const nextIdx = completedSteps.length;
    if (nextIdx < CLOSURE_STEPS.length) {
      setCompletedSteps((prev) => [...prev, CLOSURE_STEPS[nextIdx].id]);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  const activeDeal = bookings[0];
  const progress = Math.round((completedSteps.length / CLOSURE_STEPS.length) * 100);

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl mx-auto">
      <div className="flex items-center gap-3">
        <Handshake className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Deal Closure</h1>
          <p className="text-slate-500 text-xs mt-0.5">Track your transaction to completion.</p>
        </div>
      </div>

      {activeDeal ? (
        <Card className="glass-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-bold text-slate-900">{activeDeal.property?.title}</p>
              <p className="text-xs text-slate-500">{activeDeal.date}</p>
            </div>
            <Badge variant="info">{progress}% Complete</Badge>
          </div>
          <div className="h-2 bg-slate-100 rounded-full mb-6 overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
          <div className="flex flex-col gap-3">
            {CLOSURE_STEPS.map((step) => {
              const done = completedSteps.includes(step.id);
              return (
                <div key={step.id} className="flex items-center gap-3">
                  {done ? (
                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300" />
                  )}
                  <span className={`text-sm ${done ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>{step.label}</span>
                </div>
              );
            })}
          </div>
          {completedSteps.length < CLOSURE_STEPS.length && (
            <Button onClick={advanceStep} className="w-full mt-6">Advance to Next Step</Button>
          )}
        </Card>
      ) : (
        <Card className="glass-card text-center py-12">
          <p className="text-slate-500 text-sm">No active deals in closure. Confirm a booking to start.</p>
        </Card>
      )}
    </div>
  );
};

export default SecureDealClosure;
