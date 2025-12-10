export function formatAddress(address: string, chars = 6): string {
  if (!address) return '';
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function formatNumber(num: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(num);
}

export function formatPercentage(num: number, decimals = 2): string {
  return `${formatNumber(num * 100, decimals)}%`;
}

export function formatStake(lamports: number): string {
  const sol = lamports / 1e9;
  if (sol >= 1e6) {
    return `${formatNumber(sol / 1e6, 2)}M SOL`;
  }
  if (sol >= 1e3) {
    return `${formatNumber(sol / 1e3, 2)}K SOL`;
  }
  return `${formatNumber(sol, 2)} SOL`;
}

export function getStatusColor(status: 'active' | 'inactive' | 'degraded' | undefined): string {
  switch (status) {
    case 'active':
      return '#10b981'; // green
    case 'degraded':
      return '#f59e0b'; // amber
    case 'inactive':
      return '#ef4444'; // red
    default:
      return '#6b7280'; // gray
  }
}

export function getStatusBgColor(status: 'active' | 'inactive' | 'degraded' | undefined): string {
  switch (status) {
    case 'active':
      return 'bg-green-50';
    case 'degraded':
      return 'bg-amber-50';
    case 'inactive':
      return 'bg-red-50';
    default:
      return 'bg-gray-50';
  }
}

export function getStatusTextColor(status: 'active' | 'inactive' | 'degraded' | undefined): string {
  switch (status) {
    case 'active':
      return 'text-green-700';
    case 'degraded':
      return 'text-amber-700';
    case 'inactive':
      return 'text-red-700';
    default:
      return 'text-gray-700';
  }
}

export function getStatusBadgeColor(status: 'active' | 'inactive' | 'degraded' | undefined): string {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'degraded':
      return 'bg-amber-100 text-amber-800';
    case 'inactive':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export function calculateHealthScore(uptime: number, skipRate: number): number {
  const uptimeScore = uptime * 0.6; // 60% weight
  const skipRateScore = (100 - skipRate * 100) * 0.4; // 40% weight
  return Math.max(0, Math.min(100, uptimeScore + skipRateScore));
}

export function sortPNodes(
  pnodes: Array<Record<string, unknown>>,
  sortBy: string,
  ascending = true
): Array<Record<string, unknown>> {
  const sorted = [...pnodes].sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];

    if (typeof aVal === 'string' && typeof bVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal === bVal) return 0;

    // Safe comparison
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return ascending ? aVal - bVal : bVal - aVal;
    }

    const comparison = String(aVal) > String(bVal) ? 1 : -1;
    return ascending ? comparison : -comparison;
  });

  return sorted;
}

export function filterPNodes(
  pnodes: Array<Record<string, unknown>>,
  searchTerm: string,
  statusFilter?: string
): Array<Record<string, unknown>> {
  return pnodes.filter((pnode) => {
    const matchesSearch = 
      !searchTerm ||
      String(pnode.id).toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(pnode.pubkey).toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(pnode.rpc_url).toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = 
      !statusFilter || String(pnode.status) === statusFilter;

    return matchesSearch && matchesStatus;
  });
}
