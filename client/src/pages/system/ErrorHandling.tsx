import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, RefreshCw, Home, WifiOff } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

const ERROR_SCENARIOS = [
  { icon: WifiOff, code: 'NETWORK_ERROR', title: 'Connection Lost', desc: 'Unable to reach the server. Check your internet connection.' },
  { icon: AlertTriangle, code: '404', title: 'Not Found', desc: 'The requested resource could not be located.' },
  { icon: AlertTriangle, code: '500', title: 'Server Error', desc: 'Something went wrong on our end. Please try again.' },
];

export const ErrorHandling: React.FC = () => {
  const navigate = useNavigate();
  const [simulating, setSimulating] = useState(false);
  const [activeError, setActiveError] = useState<typeof ERROR_SCENARIOS[0] | null>(null);

  const simulateError = (scenario: typeof ERROR_SCENARIOS[0]) => {
    setSimulating(true);
    setActiveError(null);
    setTimeout(() => {
      setActiveError(scenario);
      setSimulating(false);
    }, 800);
  };

  const handleRetry = () => {
    setActiveError(null);
    window.location.reload();
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col gap-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Error Handling Demo</h1>
        <p className="text-slate-500 text-xs mt-0.5">Simulate and preview error recovery UI patterns.</p>
      </div>

      {!activeError ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ERROR_SCENARIOS.map((scenario) => (
            <Card key={scenario.code} className="glass-card text-center py-6 cursor-pointer hover:ring-2 hover:ring-blue-200 transition" onClick={() => simulateError(scenario)}>
              <scenario.icon className="h-8 w-8 text-amber-500 mx-auto mb-3" />
              <p className="font-bold text-sm text-slate-900">{scenario.title}</p>
              <p className="text-xs text-slate-400 mt-1">{scenario.code}</p>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="glass-card text-center py-12">
          <activeError.icon className="h-14 w-14 text-red-500 mx-auto mb-4" />
          <p className="text-xs font-mono text-slate-400 mb-2">{activeError.code}</p>
          <h2 className="text-xl font-bold text-slate-900">{activeError.title}</h2>
          <p className="text-sm text-slate-500 mt-2 max-w-sm mx-auto">{activeError.desc}</p>
          <div className="flex gap-3 justify-center mt-6">
            <Button onClick={handleRetry}>
              <RefreshCw className="h-4 w-4" /> Retry
            </Button>
            <Button variant="secondary" onClick={() => navigate('/')}>
              <Home className="h-4 w-4" /> Go Home
            </Button>
          </div>
        </Card>
      )}

      {simulating && (
        <div className="text-center">
          <svg className="animate-spin h-6 w-6 text-blue-600 mx-auto" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-xs text-slate-500 mt-2">Simulating error...</p>
        </div>
      )}
    </div>
  );
};

export default ErrorHandling;
