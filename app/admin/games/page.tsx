import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getGames } from '@/lib/db/games';
import AdminSyncButton from '@/components/AdminSyncButton';
import { ShieldAlert, CheckCircle, XCircle, Edit, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Game & Feed Management | PlayGemo Admin',
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = 'force-dynamic';

export default async function AdminGamesPage() {
  const { games, total } = await getGames({
    limit: 50,
    activeOnly: false,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Admin header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 rounded-2xl bg-surface-card border border-surface-border">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>Admin Control Panel</span>
          </div>
          <h1 className="text-2xl font-bold text-white">
            GameMonetize Feed & SEO Management
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Synchronize official GameMonetize catalog games and configure individual SEO metadata.
          </p>
        </div>

        {/* Manual Sync Control (Requirement 15) */}
        <AdminSyncButton />
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400 px-1">
        <span>Displaying latest <strong className="text-white">{games.length}</strong> of <strong className="text-white">{total}</strong> games</span>
      </div>

      {/* Games Table */}
      <div className="rounded-2xl bg-surface-card border border-surface-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-slate-900/80 text-gray-400 uppercase tracking-wider border-b border-surface-border text-[11px]">
              <tr>
                <th className="px-4 py-3.5">ID & Title</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Resolution</th>
                <th className="px-4 py-3.5">SEO Title Status</th>
                <th className="px-4 py-3.5 text-center">Active</th>
                <th className="px-4 py-3.5 text-center">Indexable</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {games.map((g) => (
                <tr key={g.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="px-4 py-3 font-medium text-white max-w-xs">
                    <div className="truncate font-semibold">{g.title}</div>
                    <div className="text-[11px] text-gray-500 font-mono">
                      ID: {g.gameMonetizeId || g.id} • /games/{g.slug}
                    </div>
                  </td>
                  <td className="px-4 py-3 capitalize text-gray-400">
                    <span className="px-2 py-0.5 rounded bg-surface-dark border border-surface-border text-[11px]">
                      {g.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 font-mono text-[11px]">
                    {g.width || 800} x {g.height || 600}
                  </td>
                  <td className="px-4 py-3">
                    {g.seoTitle ? (
                      <span className="text-emerald-400 truncate max-w-xs block" title={g.seoTitle}>
                        Custom ({g.seoTitle.length} chars)
                      </span>
                    ) : (
                      <span className="text-gray-500 italic">Default template</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {g.isActive ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400 mx-auto" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500 mx-auto" aria-hidden="true" />
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {g.isIndexable ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400 mx-auto" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-4 h-4 text-amber-500 mx-auto" aria-hidden="true" />
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/games/${g.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-indigo-600/30 text-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
                      >
                        <Edit className="w-3 h-3" />
                        <span>Edit</span>
                      </Link>
                      {g.isActive && (
                        <Link
                          href={`/games/${g.slug}`}
                          target="_blank"
                          className="p-1 rounded text-gray-400 hover:text-white"
                          title="View Live Page"
                        >
                          <Globe className="w-3.5 h-3.5" />
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
