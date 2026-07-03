import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, LayoutDashboard } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';

export const Forbidden: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background ambient glow shapes */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <Card className="w-full max-w-lg text-center flex flex-col items-center gap-6 p-8 md:p-12 animate-fade-in relative z-10">
        <div className="h-16 w-16 rounded-2xl bg-rose-50 flex items-center justify-center border border-rose-100/50 text-rose-600">
          <ShieldAlert className="h-10 w-10 animate-bounce" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">403: Access Denied</h1>
          <p className="text-slate-500 text-sm leading-relaxed max-w-sm mx-auto">
            You don't have the permissions required to view this page. If you believe this is an error, please contact your system administrator.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
          <Button 
            variant="secondary" 
            onClick={() => navigate(-1)} 
            className="flex-1"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>
          <Button 
            variant="primary" 
            onClick={() => navigate('/dashboard')} 
            className="flex-1"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Forbidden;
