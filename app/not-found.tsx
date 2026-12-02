import React from 'react';
import Link from 'next/link';
import { Gamepad2, Home, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-[#58F287]/10 border border-[#58F287]/30 flex items-center justify-center text-[#58F287]">
        <Gamepad2 className="w-8 h-8" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#58F287]">
          Error 404 • Page Not Found
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F5F8F5] tracking-tight">
          Game Over! Page Not Available
        </h1>
        <p className="text-[#8E9E94] text-sm max-w-md mx-auto leading-relaxed">
          The game or page you are looking for may have been retired, moved, or is temporarily inactive. Check out our active game library below.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#58F287] text-[#090D0C] font-bold text-sm hover:bg-[#8DFFAF] transition-colors shadow-lg shadow-[#58F287]/20"
        >
          <Home className="w-4 h-4" aria-hidden="true" />
          Back to Homepage
        </Link>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E1611] border border-white/10 text-[#B6C4BA] font-semibold text-sm hover:text-[#F5F8F5] hover:border-[#58F287]/40 transition-colors"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          Search Active Games
        </Link>
      </div>

      <div className="pt-8 border-t border-white/10 text-xs text-[#8E9E94]">
        <p>Explore popular categories:</p>
        <div className="flex justify-center gap-4 mt-2">
          <Link href="/categories/action" className="hover:text-[#58F287] transition-colors">Action</Link>
          <Link href="/categories/racing" className="hover:text-[#58F287] transition-colors">Racing</Link>
          <Link href="/categories/puzzle" className="hover:text-[#58F287] transition-colors">Puzzle</Link>
          <Link href="/categories/sports" className="hover:text-[#58F287] transition-colors">Sports</Link>
        </div>
      </div>
    </div>
  );
}
