'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full p-8 rounded-[16px] bg-[#0E1611] border border-white/10 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#58F287]/10 border border-[#58F287]/30 text-[#58F287] text-xs font-bold uppercase tracking-wider">
          Something went wrong
        </div>
        <h2 className="text-2xl font-black text-[#F5F8F5]">
          Oops! Page failed to load
        </h2>
        <p className="text-sm text-[#8E9E94]">
          {error.message || 'An unexpected error occurred while rendering this page.'}
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#58F287] text-[#090D0C] text-xs font-bold hover:bg-[#8DFFAF] transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.04] text-[#F5F8F5] text-xs font-bold hover:border-[#58F287]/40 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
