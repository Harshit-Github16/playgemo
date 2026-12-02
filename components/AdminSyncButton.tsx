'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCw, CheckCircle, AlertCircle, Database } from 'lucide-react';

export default function AdminSyncButton() {
  const router = useRouter();
  const [syncing, setSyncing] = useState(false);
  const [feedPage, setFeedPage] = useState(1);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSync = async () => {
    setSyncing(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/admin/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page: feedPage }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to sync games');
      }

      setStatusMessage({
        type: 'success',
        text: data.message || `Successfully synced ${data.totalFetched} games from feed page ${feedPage}!`,
      });

      // Refresh admin page view
      router.refresh();
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err.message || 'An error occurred while syncing.',
      });
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5 bg-surface-dark border border-surface-border px-3 py-1.5 rounded-lg text-xs text-gray-300">
          <span>Feed Page:</span>
          <select
            value={feedPage}
            onChange={(e) => setFeedPage(Number(e.target.value))}
            disabled={syncing}
            className="bg-transparent text-white font-semibold outline-none cursor-pointer"
          >
            <option value={1} className="bg-slate-900">Page 1 (Games 1 - 2000)</option>
            <option value={2} className="bg-slate-900">Page 2 (Games 2001 - 4000)</option>
            <option value={3} className="bg-slate-900">Page 3 (Games 4001 - 6000)</option>
          </select>
        </div>

        <button
          onClick={handleSync}
          disabled={syncing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#02fe02] hover:bg-[#00e500] text-black text-xs font-black transition-all shadow-md disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{syncing ? 'Syncing Feed...' : 'Sync Games from GameMonetize'}</span>
        </button>
      </div>

      {statusMessage && (
        <div
          className={`p-3 rounded-lg text-xs flex items-center gap-2 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
              : 'bg-rose-500/10 border border-rose-500/30 text-rose-300'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}
    </div>
  );
}

