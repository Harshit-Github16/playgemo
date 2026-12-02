'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark" style={{ backgroundColor: '#090D0C', colorScheme: 'dark' }}>
      <body className="bg-[#090D0C] text-[#F5F8F5] min-h-screen flex items-center justify-center px-4 antialiased">
        <div className="max-w-md w-full p-8 rounded-[16px] bg-[#0E1611] border border-white/10 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#58F287]/10 border border-[#58F287]/30 text-[#58F287] text-xs font-bold uppercase tracking-wider">
            Application Error
          </div>
          <h2 className="text-2xl font-black text-[#F5F8F5]">
            Something went wrong
          </h2>
          <p className="text-sm text-[#8E9E94]">
            {error?.message || 'An unexpected error occurred. Please try refreshing the page.'}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#58F287] text-[#090D0C] text-xs font-bold hover:bg-[#8DFFAF] transition-colors"
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
