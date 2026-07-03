import React, { useEffect, useState } from 'react';
import { CreditCard, Calendar, ShieldCheck, Download, ArrowLeftRight, CheckCircle2, XCircle } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';

interface Payment {
  id: string;
  amount: number;
  type: 'BOOKING' | 'DEPOSIT' | 'MEMBERSHIP';
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  createdAt: string;
}

export const PaymentHistory: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await api.get('/payments/history');
      setPayments(response.data);
    } catch (error) {
      console.error('Error fetching payments history:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const downloadReceipt = (payment: Payment) => {
    // Simulate downloading invoice PDF
    const content = `
=========================================
          ESTATEHUB INVOICE RECEIPT
=========================================
Transaction ID: ${payment.id}
Date: ${new Date(payment.createdAt).toLocaleDateString()}
Amount: $${payment.amount}
Payment Type: ${payment.type}
Status: ${payment.status} (Simulated Transaction)
-----------------------------------------
This is a simulated demo transaction invoice.
Thank you for using EstateHub!
=========================================
    `;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `receipt_${payment.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const statusBadge = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <Badge variant="success">Completed</Badge>;
      case 'FAILED':
        return <Badge variant="danger">Failed</Badge>;
      default:
        return <Badge variant="warning">Pending</Badge>;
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

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-5xl mx-auto px-4 md:px-0">
      <div className="flex items-center gap-3">
        <CreditCard className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Payments & Invoices</h1>
          <p className="text-slate-500 text-xs mt-0.5">Manage visit booking fees, deposits, and premium invoices.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Info panel */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Card className="glass-card p-6 border-slate-100 shadow-md flex flex-col gap-4 bg-gradient-to-br from-blue-600 to-indigo-700 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[30px] pointer-events-none"></div>
            <h3 className="font-bold text-sm border-b border-white/10 pb-3 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-200" /> Transaction Security
            </h3>
            <p className="text-xs text-white/80 leading-relaxed">
              All transactions processed are fully simulated for portfolio and demonstration purposes. No real bank accounts or credit details are processed or stored on local servers.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold bg-white/10 p-3 rounded-lg border border-white/10">
              <ArrowLeftRight className="h-4 w-4" /> Demo Mode Enabled
            </div>
          </Card>
        </div>

        {/* Transactions list */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <Card className="glass-card p-6 border-slate-100 shadow-md flex flex-col gap-4">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-500" /> Transaction History
            </h3>

            {payments.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center justify-center gap-3">
                <CreditCard className="h-10 w-10 text-slate-300" />
                <p className="text-slate-400 text-xs font-semibold">No transactions recorded yet.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {payments.map((pay) => (
                  <div key={pay.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50/80 border border-slate-200/50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${pay.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                        {pay.status === 'COMPLETED' ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-xs truncate max-w-[200px]">{pay.type} Payment</p>
                        <p className="text-[10px] text-slate-400">{new Date(pay.createdAt).toLocaleDateString()} · ID: {pay.id.substring(0, 8)}...</p>
                        <div className="flex items-center gap-2 mt-1">
                          {statusBadge(pay.status)}
                          <span className="text-[10px] text-slate-400 font-bold bg-slate-200/60 px-2 py-0.5 rounded-full">Simulated</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:text-right shrink-0">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</span>
                        <span className="text-base font-black text-slate-900">${pay.amount.toLocaleString()}</span>
                      </div>
                      
                      {pay.status === 'COMPLETED' && (
                        <button
                          type="button"
                          onClick={() => downloadReceipt(pay)}
                          className="p-2.5 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors text-slate-600"
                          title="Download Receipt"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
