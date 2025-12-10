export interface PNode {
  id: string;
  pubkey: string;
  rpc_url: string;
  gossip_address: string;
  shred_version: number;
  version: string;
  features: string[];
  stake: number;
  lamports: number;
  activated_stake: number;
  commission: number;
  last_vote: number;
  root_slot: number;
  delinquent: boolean;
  uptime: number;
  skipRate?: number;
  apy?: number;
  epochCredits?: number;
  lastHeartbeat?: number;
  status?: 'active' | 'inactive' | 'degraded';
  avgSlotTime?: number;
  blocksProduced?: number;
  skipRateHistory?: SkipRateData[];
  performanceHistory?: PerformanceData[];
}

export interface SkipRateData {
  slot: number;
  skipRate: number;
  timestamp: number;
}

export interface PerformanceData {
  timestamp: number;
  uptime: number;
  skipRate: number;
  latency: number;
}

export interface PNodeStats {
  totalPNodes: number;
  activePNodes: number;
  inactivePNodes: number;
  averageUptime: number;
  averageSkipRate: number;
  totalStake: number;
  networkHealth: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: number;
}

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}
