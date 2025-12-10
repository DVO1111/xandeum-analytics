import { useState, useCallback } from 'react';
import { Header, StatsDashboard, PNodesTable, SearchAndFilter } from './components';
import { usePNodes } from './hooks/usePNodes';
import { filterPNodes } from './utils/formatting';
import xandeumRpc from './services/xandeumRpc';
import './App.css';

function App() {
  const { pnodes, stats, loading, error, refetch } = usePNodes();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [rpcUrl, setRpcUrl] = useState('https://api.xandeum.network');

  const handleRpcUrlChange = useCallback((url: string) => {
    if (url && url !== rpcUrl) {
      xandeumRpc.setRpcUrl(url);
      setRpcUrl(url);
      refetch();
    }
  }, [rpcUrl, refetch]);

  const handleRefresh = useCallback(async () => {
    await refetch();
  }, [refetch]);

  const filteredPnodes = filterPNodes(
    pnodes as unknown as Array<Record<string, unknown>>,
    searchTerm,
    statusFilter || undefined
  ) as unknown as typeof pnodes;

  return (
    <div className="min-h-screen bg-slate-100">
      <Header
        onRefresh={handleRefresh}
        loading={loading}
        rpcUrl={rpcUrl}
        onRpcUrlChange={handleRpcUrlChange}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-red-700">
            <p className="font-semibold">Error loading pNodes</p>
            <p className="text-sm mt-1">{error}</p>
            <p className="text-xs mt-2 text-red-600">
              Make sure the RPC URL is correct and accessible.
            </p>
          </div>
        )}

        <StatsDashboard stats={stats} loading={loading} />

        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          resultCount={filteredPnodes.length}
        />

        <PNodesTable pnodes={filteredPnodes} loading={loading} />

        {!loading && !error && pnodes.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-slate-600 text-lg mb-4">
              No pNodes data available yet.
            </p>
            <p className="text-slate-500 text-sm">
              Click the refresh button in the header to load pNode data from the RPC endpoint.
            </p>
          </div>
        )}

        <footer className="mt-12 py-6 border-t border-slate-200 text-center text-slate-500 text-sm">
          <p>
            Xandeum pNode Analytics  Data updates every 30 seconds {' '}
            <a
              href="https://xandeum.network"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 hover:text-emerald-700"
            >
              xandeum.network
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
