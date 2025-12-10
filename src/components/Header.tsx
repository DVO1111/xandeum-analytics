import React from 'react';
import { Activity, Settings, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onRefresh: () => Promise<void>;
  loading: boolean;
  rpcUrl: string;
  onRpcUrlChange: (url: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onRefresh,
  loading,
  rpcUrl,
  onRpcUrlChange,
}) => {
  const [showSettings, setShowSettings] = React.useState(false);
  const [tempUrl, setTempUrl] = React.useState(rpcUrl);

  const handleSaveUrl = () => {
    onRpcUrlChange(tempUrl);
    setShowSettings(false);
  };

  return (
    <>
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Activity className="w-8 h-8 text-emerald-400" />
              <h1 className="text-3xl font-bold">Xandeum pNode Analytics</h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onRefresh}
                disabled={loading}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Refresh data"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
          <p className="text-slate-300 text-sm">
            Real-time monitoring of Xandeum storage provider nodes
          </p>
        </div>
      </header>

      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4 text-slate-900">Settings</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                RPC URL
              </label>
              <input
                type="text"
                value={tempUrl}
                onChange={(e) => setTempUrl(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
                placeholder="https://api.xandeum.network"
              />
              <p className="text-xs text-slate-500 mt-2">
                Current: {rpcUrl}
              </p>
              <div className="mt-3 pt-3 border-t border-slate-200">
                <p className="text-xs font-medium text-slate-600 mb-2">Suggested endpoints:</p>
                <div className="space-y-1">
                  <button
                    onClick={() => setTempUrl('https://api.xandeum.network')}
                    className="w-full text-left text-xs px-2 py-1 text-slate-600 hover:bg-slate-100 rounded transition-colors"
                  >
                    https://api.xandeum.network
                  </button>
                  <button
                    onClick={() => setTempUrl('https://rpc.xandeum.network')}
                    className="w-full text-left text-xs px-2 py-1 text-slate-600 hover:bg-slate-100 rounded transition-colors"
                  >
                    https://rpc.xandeum.network
                  </button>
                  <button
                    onClick={() => setTempUrl('http://localhost:8899')}
                    className="w-full text-left text-xs px-2 py-1 text-slate-600 hover:bg-slate-100 rounded transition-colors"
                  >
                    http://localhost:8899 (Local)
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 px-4 py-2 bg-slate-200 text-slate-900 rounded-lg hover:bg-slate-300 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveUrl}
                className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
