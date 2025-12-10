import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { PNode } from '../types';

export class XandeumRPC {
  private rpcUrl: string;
  private client: AxiosInstance;
  private requestCache: Map<string, { data: unknown; timestamp: number }> = new Map();
  private readonly cacheMaxAge = 60000; // 1 minute
  private static readonly DEFAULT_ENDPOINTS = [
    'https://api.xandeum.network',
    'https://rpc.xandeum.network',
    'http://localhost:8899', // Local validator
  ];

  constructor(rpcUrl: string = XandeumRPC.DEFAULT_ENDPOINTS[0]) {
    this.rpcUrl = rpcUrl;
    this.client = axios.create({
      baseURL: this.rpcUrl,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  private getCacheKey(method: string, params: unknown[]): string {
    return `${method}:${JSON.stringify(params)}`;
  }

  private getFromCache(key: string): unknown | null {
    const cached = this.requestCache.get(key);
    if (cached && Date.now() - cached.timestamp < this.cacheMaxAge) {
      return cached.data;
    }
    this.requestCache.delete(key);
    return null;
  }

  private setCache(key: string, data: unknown): void {
    this.requestCache.set(key, { data, timestamp: Date.now() });
  }

  async call<T>(method: string, params: unknown[] = []): Promise<T> {
    const cacheKey = this.getCacheKey(method, params);
    const cached = this.getFromCache(cacheKey);
    
    if (cached) {
      return cached as T;
    }

    try {
      const response = await this.client.post('/', {
        jsonrpc: '2.0',
        id: Math.random(),
        method,
        params,
      });

      if (response.data.error) {
        throw new Error(`RPC Error: ${response.data.error.message}`);
      }

      this.setCache(cacheKey, response.data.result);
      return response.data.result as T;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const details = error.response?.status 
          ? `HTTP ${error.response.status}`
          : error.code === 'ECONNREFUSED'
          ? 'Connection refused - RPC server not responding'
          : 'Network timeout or unreachable';
        throw new Error(`RPC Call Failed: ${details}`);
      }
      throw error;
    }
  }

  async getPNodeList(): Promise<PNode[]> {
    try {
      const pnodes = await this.call<Record<string, unknown>[]>('getPnodeList', []);
      
      // Transform raw RPC response to PNode interface
      return pnodes.map((pnode: Record<string, unknown>) => ({
        id: String(pnode.pubkey || ''),
        pubkey: String(pnode.pubkey || ''),
        rpc_url: String(pnode.rpc || ''),
        gossip_address: String(pnode.gossip || ''),
        shred_version: Number(pnode.shred_version || 0),
        version: String(pnode.version || ''),
        features: Array.isArray(pnode.features) ? pnode.features as string[] : [],
        stake: Number(pnode.stake || 0),
        lamports: Number(pnode.lamports || 0),
        activated_stake: Number(pnode.activated_stake || 0),
        commission: Number(pnode.commission || 0),
        last_vote: Number(pnode.last_vote || 0),
        root_slot: Number(pnode.root_slot || 0),
        delinquent: Boolean(pnode.delinquent),
        uptime: Number(pnode.uptime || 0),
        skipRate: Number(pnode.skip_rate || 0),
        status: this.determineStatus(Number(pnode.uptime || 0)),
      } as PNode));
    } catch (error) {
      console.error('Failed to fetch pNode list:', error);
      throw error;
    }
  }

  async getPNodeInfo(pubkey: string): Promise<PNode | null> {
    try {
      const info = await this.call<Record<string, unknown>>('getPnodeInfo', [pubkey]);
      
      if (!info) return null;

      return {
        id: pubkey,
        pubkey: String(info.pubkey || pubkey),
        rpc_url: String(info.rpc || ''),
        gossip_address: String(info.gossip || ''),
        shred_version: Number(info.shred_version || 0),
        version: String(info.version || ''),
        features: Array.isArray(info.features) ? info.features as string[] : [],
        stake: Number(info.stake || 0),
        lamports: Number(info.lamports || 0),
        activated_stake: Number(info.activated_stake || 0),
        commission: Number(info.commission || 0),
        last_vote: Number(info.last_vote || 0),
        root_slot: Number(info.root_slot || 0),
        delinquent: Boolean(info.delinquent),
        uptime: Number(info.uptime || 0),
        skipRate: Number(info.skip_rate || 0),
        status: this.determineStatus(Number(info.uptime || 0)),
      } as PNode;
    } catch (error) {
      console.error(`Failed to fetch pNode info for ${pubkey}:`, error);
      return null;
    }
  }

  async getNetworkStats(): Promise<Record<string, unknown>> {
    try {
      return await this.call<Record<string, unknown>>('getNetworkStats', []);
    } catch (error) {
      console.error('Failed to fetch network stats:', error);
      throw error;
    }
  }

  async getPNodeClusterInfo(): Promise<Record<string, unknown>> {
    try {
      return await this.call<Record<string, unknown>>('getClusterNodes', []);
    } catch (error) {
      console.error('Failed to fetch cluster info:', error);
      throw error;
    }
  }

  private determineStatus(uptime: number): 'active' | 'inactive' | 'degraded' {
    if (uptime >= 98) return 'active';
    if (uptime >= 90) return 'degraded';
    return 'inactive';
  }

  setRpcUrl(url: string): void {
    this.rpcUrl = url;
    this.client = axios.create({
      baseURL: url,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    this.requestCache.clear(); // Clear cache on URL change
  }

  getRpcUrl(): string {
    return this.rpcUrl;
  }

  getAvailableEndpoints(): string[] {
    return XandeumRPC.DEFAULT_ENDPOINTS;
  }

  clearCache(): void {
    this.requestCache.clear();
  }
}

export default new XandeumRPC();
