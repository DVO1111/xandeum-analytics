import React from 'react';
import type { PNodeStats } from '../types';
import { formatNumber, formatStake, formatPercentage } from '../utils/formatting';
import { Activity, Server, TrendingUp, Zap } from 'lucide-react';

interface StatsDashboardProps {
  stats: PNodeStats | null;
  loading: boolean;
}

const StatCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext?: string;
  color: string;
}> = ({ icon, label, value, subtext, color }) => (
  <div className={`${color} rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow`}>
    <div className="flex items-center justify-between mb-2">
      <h3 className="text-sm font-medium text-slate-600">{label}</h3>
      <div className="text-slate-400">{icon}</div>
    </div>
    <p className="text-2xl font-bold text-slate-900">{value}</p>
    {subtext && <p className="text-xs text-slate-500 mt-1">{subtext}</p>}
  </div>
);

export const StatsDashboard: React.FC<StatsDashboardProps> = ({ stats, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-slate-200 rounded-lg h-32"></div>
        ))}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<Server className="w-5 h-5" />}
          label="Total pNodes"
          value="—"
          color="bg-blue-50"
        />
        <StatCard
          icon={<Activity className="w-5 h-5" />}
          label="Active"
          value="—"
          color="bg-green-50"
        />
        <StatCard
          icon={<TrendingUp className="w-5 h-5" />}
          label="Avg Uptime"
          value="—"
          color="bg-amber-50"
        />
        <StatCard
          icon={<Zap className="w-5 h-5" />}
          label="Network Health"
          value="—"
          color="bg-purple-50"
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatCard
        icon={<Server className="w-5 h-5 text-blue-600" />}
        label="Total pNodes"
        value={formatNumber(stats.totalPNodes, 0)}
        subtext={`${stats.activePNodes} active, ${stats.inactivePNodes} inactive`}
        color="bg-blue-50"
      />
      <StatCard
        icon={<Activity className="w-5 h-5 text-green-600" />}
        label="Active pNodes"
        value={formatNumber(stats.activePNodes, 0)}
        subtext={`${formatPercentage(stats.activePNodes / stats.totalPNodes)} of total`}
        color="bg-green-50"
      />
      <StatCard
        icon={<TrendingUp className="w-5 h-5 text-amber-600" />}
        label="Avg Uptime"
        value={formatPercentage(stats.averageUptime / 100)}
        subtext={`Skip Rate: ${formatPercentage(stats.averageSkipRate / 100)}`}
        color="bg-amber-50"
      />
      <StatCard
        icon={<Zap className="w-5 h-5 text-purple-600" />}
        label="Network Health"
        value={formatPercentage(stats.networkHealth / 100)}
        subtext={`Total Stake: ${formatStake(stats.totalStake)}`}
        color="bg-purple-50"
      />
    </div>
  );
};
