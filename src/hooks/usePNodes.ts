import { useState, useEffect, useCallback } from 'react';
import type { PNode, PNodeStats } from '../types';
import xandeumRpc from '../services/xandeumRpc';

interface UsePNodesResult {
  pnodes: PNode[];
  stats: PNodeStats | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function usePNodes(): UsePNodesResult {
  const [pnodes, setPNodes] = useState<PNode[]>([]);
  const [stats, setStats] = useState<PNodeStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPNodes = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await xandeumRpc.getPNodeList();
      setPNodes(data);

      // Calculate stats
      const totalPNodes = data.length;
      const activePNodes = data.filter(p => p.status === 'active').length;
      const inactivePNodes = data.filter(p => p.status === 'inactive').length;
      const averageUptime = data.length > 0 ? 
        data.reduce((sum, p) => sum + (p.uptime || 0), 0) / data.length : 0;
      const averageSkipRate = data.length > 0 ? 
        data.reduce((sum, p) => sum + (p.skipRate || 0), 0) / data.length : 0;
      const totalStake = data.reduce((sum, p) => sum + (p.stake || 0), 0);
      const networkHealth = Math.min(100, averageUptime);

      setStats({
        totalPNodes,
        activePNodes,
        inactivePNodes,
        averageUptime,
        averageSkipRate,
        totalStake,
        networkHealth,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch pNodes';
      setError(message);
      setPNodes([]);
      setStats(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPNodes();
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchPNodes, 30000);
    
    return () => clearInterval(interval);
  }, [fetchPNodes]);

  return { pnodes, stats, loading, error, refetch: fetchPNodes };
}

export function usePNode(pubkey: string | null) {
  const [pnode, setPNode] = useState<PNode | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pubkey) return;

    const fetchPNode = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await xandeumRpc.getPNodeInfo(pubkey);
        setPNode(data);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to fetch pNode';
        setError(message);
        setPNode(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPNode();
  }, [pubkey]);

  return { pnode, loading, error };
}
