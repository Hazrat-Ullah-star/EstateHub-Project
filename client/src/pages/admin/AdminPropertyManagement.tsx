import React, { useEffect, useState, useCallback } from 'react';
import {
  Building2,
  CheckCircle,
  XCircle,
  Eye,
  Search,
  Filter,
} from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface Property {
  id: string;
  title: string;
  address: string;
  price: number;
  status: 'PENDING' | 'LIVE' | 'REJECTED' | 'DRAFT';
  purpose: 'SALE' | 'RENT';
  type: string;
  images: string[];
  createdAt: string;
  owner?: { name: string; email: string } | null;
  agent?: { name: string; email: string } | null;
}

type StatusFilter = 'ALL' | 'PENDING' | 'LIVE' | 'REJECTED';

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'neutral'> = {
  LIVE: 'success',
  PENDING: 'warning',
  REJECTED: 'danger',
  DRAFT: 'neutral',
};

export const AdminPropertyManagement: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filtered, setFiltered] = useState<Property[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('PENDING');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params: Record<string, string> = {};
      if (statusFilter !== 'ALL') params.status = statusFilter;

      const res = await api.get('/properties', { params });
      setProperties(res.data as Property[]);
    } catch (err: any) {
      setError('Failed to load properties. Ensure you are logged in as Admin.');
      console.error('Admin property fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      properties.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          (p.owner?.name || '').toLowerCase().includes(q) ||
          (p.agent?.name || '').toLowerCase().includes(q)
      )
    );
  }, [properties, search]);

  const handleApprove = async (id: string) => {
    setActionLoading(id + '_approve');
    try {
      await api.patch(`/properties/${id}/approve`);
      await fetchProperties();
    } catch (err) {
      console.error('Approve error:', err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (id: string) => {
    setActionLoading(id + '_reject');
    try {
      await api.patch(`/properties/${id}/reject`);
      await fetchProperties();
    } catch (err) {
      console.error('Reject error:', err);
    } finally {
      setActionLoading(null);
    }
  };

  const counts = {
    PENDING: properties.filter((p) => p.status === 'PENDING').length,
    LIVE: properties.filter((p) => p.status === 'LIVE').length,
    REJECTED: properties.filter((p) => p.status === 'REJECTED').length,
  };

  return (
    <div className="flex flex-col gap-7 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center">
            <Building2 className="h-5 w-5 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Property Management</h1>
            <p className="text-slate-500 text-xs mt-0.5">
              Review, approve, and manage all platform listings
            </p>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-4">
        {(
          [
            { label: 'Pending Review', count: counts.PENDING, color: 'bg-amber-50 border-amber-100', textColor: 'text-amber-600', filter: 'PENDING' as StatusFilter },
            { label: 'Live Listings', count: counts.LIVE, color: 'bg-emerald-50 border-emerald-100', textColor: 'text-emerald-600', filter: 'LIVE' as StatusFilter },
            { label: 'Rejected', count: counts.REJECTED, color: 'bg-red-50 border-red-100', textColor: 'text-red-600', filter: 'REJECTED' as StatusFilter },
          ] as const
        ).map(({ label, count, color, textColor, filter }) => (
          <button
            key={label}
            onClick={() => setStatusFilter(filter)}
            className={`text-left p-4 rounded-xl border ${color} transition hover:shadow-sm ${statusFilter === filter ? 'ring-2 ring-offset-1 ring-indigo-400' : ''}`}
          >
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{label}</p>
            <p className={`text-2xl font-black mt-1 ${textColor}`}>{count}</p>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by title, address, owner..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 outline-none transition"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-400" />
          {(['ALL', 'PENDING', 'LIVE', 'REJECTED'] as StatusFilter[]).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                statusFilter === s
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex justify-between">
          <span>{error}</span>
          <Button onClick={fetchProperties}>Retry</Button>
        </div>
      )}

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-24 gap-3">
          <svg className="animate-spin h-7 w-7 text-indigo-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-sm text-slate-500 font-semibold">Loading properties...</span>
        </div>
      ) : filtered.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-20 gap-3">
          <Building2 className="h-12 w-12 text-slate-200" />
          <p className="text-slate-400 text-sm">No properties found for this filter.</p>
        </Card>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-5 py-3.5">Property</th>
                <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Owner / Agent</th>
                <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Type / Purpose</th>
                <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-4 py-3.5">Price</th>
                <th className="text-left text-xs font-bold text-slate-500 uppercase tracking-wider px-4 py-3.5">Status</th>
                <th className="text-right text-xs font-bold text-slate-500 uppercase tracking-wider px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((prop) => (
                <tr key={prop.id} className="hover:bg-slate-50/70 transition">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={prop.images?.[0] || 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=80'}
                        alt={prop.title}
                        className="h-10 w-14 rounded-lg object-cover border border-slate-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 text-xs truncate max-w-[180px]">{prop.title}</p>
                        <p className="text-[10px] text-slate-400 truncate max-w-[180px] mt-0.5">{prop.address}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <div>
                      {prop.owner && (
                        <p className="text-xs font-semibold text-slate-700 truncate max-w-[140px]">
                          {prop.owner.name}
                        </p>
                      )}
                      {prop.agent && (
                        <p className="text-[10px] text-slate-400 truncate max-w-[140px]">
                          Agent: {prop.agent.name}
                        </p>
                      )}
                      {!prop.owner && !prop.agent && (
                        <span className="text-[10px] text-slate-300">—</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <p className="text-xs text-slate-600">{prop.type}</p>
                    <Badge variant={prop.purpose === 'SALE' ? 'info' : 'success'}>
                      {prop.purpose}
                    </Badge>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-black text-indigo-700">
                      ${prop.price.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <Badge variant={statusVariant[prop.status] || 'neutral'}>
                      {prop.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <a
                        href={`/properties/${prop.id}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
                        title="View property"
                      >
                        <Eye className="h-4 w-4" />
                      </a>
                      {prop.status === 'PENDING' && (
                        <>
                          <Button
                            onClick={() => handleApprove(prop.id)}
                            isLoading={actionLoading === prop.id + '_approve'}
                            className="px-3 py-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white border-0 gap-1"
                          >
                            <CheckCircle className="h-3.5 w-3.5" />
                            Approve
                          </Button>
                          <Button
                            onClick={() => handleReject(prop.id)}
                            isLoading={actionLoading === prop.id + '_reject'}
                            variant="danger"
                            className="px-3 py-1.5 text-xs gap-1"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </Button>
                        </>
                      )}
                      {prop.status === 'LIVE' && (
                        <Button
                          onClick={() => handleReject(prop.id)}
                          isLoading={actionLoading === prop.id + '_reject'}
                          variant="danger"
                          className="px-3 py-1.5 text-xs gap-1"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Take Down
                        </Button>
                      )}
                      {prop.status === 'REJECTED' && (
                        <Button
                          onClick={() => handleApprove(prop.id)}
                          isLoading={actionLoading === prop.id + '_approve'}
                          className="px-3 py-1.5 text-xs gap-1"
                          variant="secondary"
                        >
                          <CheckCircle className="h-3.5 w-3.5" />
                          Re-approve
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPropertyManagement;
