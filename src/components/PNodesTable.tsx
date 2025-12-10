import React, { useState } from 'react';
import type { PNode } from '../types';
import {
  formatAddress,
  formatNumber,
  formatStake,
  formatPercentage,
  getStatusBadgeColor,
} from '../utils/formatting';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

interface PNodesTableProps {
  pnodes: PNode[];
  loading: boolean;
}

type SortField = keyof PNode | null;

export const PNodesTable: React.FC<PNodesTableProps> = ({ pnodes, loading }) => {
  const [sortField, setSortField] = useState<SortField>('uptime');
  const [sortAsc, setSortAsc] = useState(false);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const sortedPnodes = [...pnodes].sort((a, b) => {
    if (!sortField) return 0;

    let aVal = a[sortField];
    let bVal = b[sortField];

    // Handle undefined values
    if (aVal === undefined) aVal = 0;
    if (bVal === undefined) bVal = 0;

    if (typeof aVal === 'string') {
      aVal = (aVal as string).toLowerCase();
      bVal = (bVal as string).toLowerCase();
    }

    const comparison = aVal > bVal ? 1 : -1;
    return sortAsc ? comparison : -comparison;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <div className="w-4 h-4 opacity-20" />;
    }
    return sortAsc ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  const SortHeader = ({
    label,
    field,
  }: {
    label: string;
    field: SortField;
  }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 hover:bg-slate-100 px-2 py-1 rounded transition-colors font-semibold text-slate-700"
    >
      {label}
      <SortIcon field={field} />
    </button>
  );

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-12 bg-slate-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-3 text-left">
                <SortHeader label="Address" field="pubkey" />
              </th>
              <th className="px-6 py-3 text-right">
                <SortHeader label="Uptime" field="uptime" />
              </th>
              <th className="px-6 py-3 text-right">
                <SortHeader label="Skip Rate" field="skipRate" />
              </th>
              <th className="px-6 py-3 text-right">
                <SortHeader label="Commission" field="commission" />
              </th>
              <th className="px-6 py-3 text-right">
                <SortHeader label="Stake" field="stake" />
              </th>
              <th className="px-6 py-3 text-left">
                <SortHeader label="Status" field="status" />
              </th>
              <th className="px-6 py-3 text-center">Version</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {sortedPnodes.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-8 text-center text-slate-500">
                  No pNodes available
                </td>
              </tr>
            ) : (
              sortedPnodes.map((pnode) => (
                <React.Fragment key={pnode.id}>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-mono text-sm font-medium text-slate-900">
                          {formatAddress(pnode.pubkey, 4)}
                        </span>
                        <span className="text-xs text-slate-500 mt-1">
                          {formatAddress(pnode.rpc_url, 8)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-slate-900">
                        {formatPercentage(pnode.uptime / 100)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-slate-900">
                        {formatPercentage((pnode.skipRate || 0) / 100)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-slate-900">
                        {pnode.commission}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-semibold text-slate-900">
                        {formatStake(pnode.stake)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadgeColor(
                          pnode.status
                        )}`}
                      >
                        {pnode.status || 'Unknown'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm text-slate-600 font-mono">
                        {pnode.version || '—'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() =>
                            setExpandedRow(
                              expandedRow === pnode.id ? null : pnode.id
                            )
                          }
                          className="p-1 hover:bg-slate-200 rounded transition-colors"
                          title="View details"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              expandedRow === pnode.id ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {pnode.rpc_url && (
                          <a
                            href={pnode.rpc_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 hover:bg-slate-200 rounded transition-colors"
                            title="Open RPC URL"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                  {expandedRow === pnode.id && (
                    <tr className="bg-slate-50">
                      <td colSpan={8} className="px-6 py-4">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          <DetailItem
                            label="Gossip Address"
                            value={pnode.gossip_address}
                          />
                          <DetailItem
                            label="Shred Version"
                            value={String(pnode.shred_version)}
                          />
                          <DetailItem
                            label="Last Vote"
                            value={formatNumber(pnode.last_vote, 0)}
                          />
                          <DetailItem
                            label="Root Slot"
                            value={formatNumber(pnode.root_slot, 0)}
                          />
                          <DetailItem
                            label="Activated Stake"
                            value={formatStake(pnode.activated_stake)}
                          />
                          <DetailItem
                            label="Lamports"
                            value={formatNumber(pnode.lamports, 0)}
                          />
                          <DetailItem
                            label="Delinquent"
                            value={pnode.delinquent ? 'Yes' : 'No'}
                          />
                          {pnode.features && pnode.features.length > 0 && (
                            <div className="col-span-2 md:col-span-3 lg:col-span-4">
                              <p className="text-xs font-semibold text-slate-600 mb-2">
                                Features:
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {pnode.features.map((feature) => (
                                  <span
                                    key={feature}
                                    className="text-xs bg-slate-200 text-slate-700 px-2 py-1 rounded font-mono"
                                  >
                                    {feature}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const DetailItem: React.FC<{ label: string; value: string }> = ({
  label,
  value,
}) => (
  <div>
    <p className="text-xs font-semibold text-slate-600 mb-1">{label}</p>
    <p className="text-sm font-mono text-slate-900 break-all">{value}</p>
  </div>
);
