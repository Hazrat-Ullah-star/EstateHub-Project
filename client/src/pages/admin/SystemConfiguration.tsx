import React, { useEffect, useState } from 'react';
import { Cog, Save } from 'lucide-react';
import api from '../../services/api/axios';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface AdminStats {
  totalUsers: number;
  activeListings: number;
  pendingListings: number;
  monthlyRevenue: number;
  totalBookings: number;
}

const CONFIG_KEY = 'estatehub_platform_config';

interface PlatformConfig {
  maintenanceMode: boolean;
  maxListingsPerUser: number;
  autoApproveListings: boolean;
  commissionRate: number;
}

const defaultConfig: PlatformConfig = {
  maintenanceMode: false,
  maxListingsPerUser: 10,
  autoApproveListings: false,
  commissionRate: 2.5,
};

export const SystemConfiguration: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [config, setConfig] = useState<PlatformConfig>(defaultConfig);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(CONFIG_KEY);
    if (stored) {
      try { setConfig({ ...defaultConfig, ...JSON.parse(stored) }); } catch { /* ignore */ }
    }
    api.get('/users/admin/stats')
      .then((res) => setStats(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = () => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
    setSaved(true);
  };

  const toggle = (key: keyof PlatformConfig) => {
    if (typeof config[key] === 'boolean') {
      setConfig((prev) => ({ ...prev, [key]: !prev[key] }));
      setSaved(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-40">
        <svg className="animate-spin h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full animate-fade-in max-w-2xl">
      <div className="flex items-center gap-3">
        <Cog className="h-7 w-7 text-blue-600" />
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">System Configuration</h1>
          <p className="text-slate-500 text-xs mt-0.5">Platform settings and operational parameters</p>
        </div>
      </div>

      {stats && (
        <Card className="glass-card flex flex-wrap gap-4">
          <Badge variant="info">{stats.totalUsers} users</Badge>
          <Badge variant="info">{stats.activeListings} listings</Badge>
          <Badge variant="warning">{stats.pendingListings} pending</Badge>
        </Card>
      )}

      <Card className="glass-card flex flex-col gap-5">
        <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
          <div>
            <p className="text-sm font-semibold text-slate-900">Maintenance Mode</p>
            <p className="text-xs text-slate-500">Disable public access temporarily</p>
          </div>
          <input type="checkbox" checked={config.maintenanceMode} onChange={() => toggle('maintenanceMode')} className="h-4 w-4" />
        </label>

        <label className="flex items-center justify-between p-4 bg-slate-50 rounded-lg cursor-pointer">
          <div>
            <p className="text-sm font-semibold text-slate-900">Auto-Approve Listings</p>
            <p className="text-xs text-slate-500">Skip manual review for trusted agents</p>
          </div>
          <input type="checkbox" checked={config.autoApproveListings} onChange={() => toggle('autoApproveListings')} className="h-4 w-4" />
        </label>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">Max Listings Per User</label>
          <input
            type="number"
            className="form-input px-3.5 py-2.5 text-xs"
            value={config.maxListingsPerUser}
            onChange={(e) => { setConfig((p) => ({ ...p, maxListingsPerUser: parseInt(e.target.value) || 1 })); setSaved(false); }}
            min={1}
            max={100}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-slate-700">Commission Rate (%)</label>
          <input
            type="number"
            step="0.1"
            className="form-input px-3.5 py-2.5 text-xs"
            value={config.commissionRate}
            onChange={(e) => { setConfig((p) => ({ ...p, commissionRate: parseFloat(e.target.value) || 0 })); setSaved(false); }}
            min={0}
            max={20}
          />
        </div>

        <Button onClick={handleSave}>
          <Save className="h-4 w-4" />
          Save Configuration
        </Button>
        {saved && <p className="text-sm text-emerald-600">Configuration saved locally.</p>}
      </Card>
    </div>
  );
};

export default SystemConfiguration;
