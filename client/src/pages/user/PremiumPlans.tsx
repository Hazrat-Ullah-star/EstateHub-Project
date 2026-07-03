import React, { useState } from 'react';
import { Award, CheckCircle, HelpCircle } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface Plan {
  name: string;
  price: number;
  type: 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE';
  features: string[];
  recommended?: boolean;
}

export const PremiumPlans: React.FC = () => {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(true);

  const plans: Plan[] = [
    {
      name: 'Basic Starter',
      price: 0,
      type: 'STARTER',
      features: ['Up to 5 active property listings', 'Basic dashboard analytics', 'Standard customer support', 'Direct messaging with clients'],
    },
    {
      name: 'Agent Professional',
      price: 49,
      type: 'PROFESSIONAL',
      features: ['Up to 50 active property listings', 'Advanced view and visitor analytics', 'Featured badge on listing results', 'Priority support response', 'Custom agent branding'],
      recommended: true,
    },
    {
      name: 'Broker Enterprise',
      price: 149,
      type: 'ENTERPRISE',
      features: ['Unlimited property listings', 'Detailed custom BI and revenue exports', 'Multiple agent seat assignment', 'Dedicated account manager', 'API access keys for platform stitching'],
    },
  ];

  const handleSubscribe = async (plan: Plan) => {
    if (plan.price === 0) {
      setMessage('You have subscribed to the Starter Free Plan.');
      setIsSuccess(true);
      return;
    }

    setLoadingPlan(plan.name);
    setMessage('');
    try {
      const response = await api.post('/payments/simulate', {
        amount: plan.price,
        type: 'MEMBERSHIP',
      });
      setMessage(`Successfully subscribed to ${plan.name}! Payment reference: ${response.data.payment.id}`);
      setIsSuccess(true);
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Transaction failed. Please try again.');
      setIsSuccess(false);
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-5xl mx-auto px-4 md:px-0">
      <div className="flex items-center gap-3">
        <Award className="h-7 w-7 text-blue-600 animate-bounce" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Premium Membership Plans</h1>
          <p className="text-slate-500 text-xs mt-0.5">Unlock advanced features, analytics dashboards, and extra listing capabilities.</p>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-xl border font-semibold text-xs text-center ${isSuccess ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`glass-card p-6 flex flex-col justify-between border-slate-100 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl relative ${
              plan.recommended ? 'ring-2 ring-blue-500 bg-blue-50/20' : 'bg-white'
            }`}
          >
            {plan.recommended && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <Badge variant="info">Recommended</Badge>
              </span>
            )}

            <div className="flex flex-col gap-4">
              <div className="text-center border-b border-slate-100 pb-4">
                <h3 className="font-extrabold text-slate-900 text-lg">{plan.name}</h3>
                <div className="mt-2 flex items-baseline justify-center gap-1">
                  <span className="text-3xl font-black text-slate-900">${plan.price}</span>
                  <span className="text-xs text-slate-400 font-semibold">/month</span>
                </div>
              </div>

              <ul className="flex flex-col gap-3 py-2">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-slate-600 leading-tight">
                    <CheckCircle className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4">
              <Button
                type="button"
                onClick={() => handleSubscribe(plan)}
                isLoading={loadingPlan === plan.name}
                className="w-full font-bold"
                variant={plan.recommended ? 'primary' : 'secondary'}
              >
                {plan.price === 0 ? 'Activate Plan' : 'Subscribe Now'}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="glass-card p-5 border-slate-100 shadow-sm flex items-center gap-3 bg-slate-50/50">
        <HelpCircle className="h-5 w-5 text-slate-400 shrink-0" />
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Need a custom custom contract for large real-estate firms or multiple broker agencies? <a href="mailto:support@estatehub.com" className="text-blue-600 font-bold hover:underline">Contact our sales team</a>.
        </p>
      </Card>
    </div>
  );
};

export default PremiumPlans;
