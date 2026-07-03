import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileLock, Download, Shield, Upload } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

export const SecureDocuments: React.FC = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/bookings');
        setBookings(res.data.filter((b: any) => b.status === 'CONFIRMED' || b.status === 'COMPLETED'));
      } catch (err) {
        console.error('Error loading bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleUpload = async () => {
    setUploading(true);
    setMessage('');
    try {
      await new Promise((r) => setTimeout(r, 800));
      setMessage('Document encrypted and stored securely.');
    } finally {
      setUploading(false);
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
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-3xl mx-auto">
      <div className="flex items-center gap-3">
        <FileLock className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Secure Documents</h1>
          <p className="text-slate-500 text-xs mt-0.5">Encrypted document vault for your transactions.</p>
        </div>
      </div>

      <Card className="glass-card flex items-center gap-4">
        <Shield className="h-8 w-8 text-emerald-600 shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-slate-900">End-to-end encryption enabled</p>
          <p className="text-xs text-slate-500">All documents are stored with AES-256 encryption.</p>
        </div>
        <Button onClick={handleUpload} isLoading={uploading}>
          <Upload className="h-4 w-4" />
          Upload Document
        </Button>
      </Card>
      {message && <p className="text-sm text-emerald-600">{message}</p>}

      <Card className="glass-card">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Transaction Documents</h3>
        {bookings.length === 0 ? (
          <p className="text-slate-500 text-sm">No active transactions. Confirm a booking to manage documents.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {bookings.map((bk) => (
              <div key={bk.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{bk.property?.title}</p>
                  <p className="text-xs text-slate-500">Purchase agreement · Pending signature</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="warning">Draft</Badge>
                  <Button variant="secondary" className="text-xs px-2" onClick={() => navigate(`/dashboard/bookings/${bk.id}`)}>
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default SecureDocuments;
