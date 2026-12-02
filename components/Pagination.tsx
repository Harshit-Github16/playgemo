import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string; // e.g. /categories/action or /?cat=racing
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const createPageUrl = (page: number) => {
    try {
      const isRelative = basePath.startsWith('/');
      const parsed = new URL(isRelative ? `https://dummy.local${basePath}` : basePath);
      if (page === 1) {
        parsed.searchParams.delete('page');
      } else {
        parsed.searchParams.set('page', String(page));
      }
      const search = parsed.search ? parsed.search : '';
      return `${parsed.pathname}${search}`;
    } catch (e) {
      const separator = basePath.includes('?') ? '&' : '?';
      return page === 1 ? basePath : `${basePath}${separator}page=${page}`;
    }
  };

  // Compute a smart window of page numbers for clean responsive UI
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    if (start > 2) {
      pages.push('...');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1) {
      pages.push('...');
    }

    pages.push(totalPages);
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <nav
      aria-label="Pagination Navigation"
      className="flex items-center justify-center space-x-1 sm:space-x-2 my-8 select-none"
    >
      {/* Previous Page Link */}
      {currentPage > 1 ? (
        <Link
          href={createPageUrl(currentPage - 1)}
          rel="prev"
          aria-label="Go to previous page"
          className="flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-semibold text-gray-300 bg-surface-card border border-surface-border rounded-xl hover:bg-surface-cardHover hover:text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Prev</span>
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600 bg-surface-card/30 border border-surface-border/30 rounded-xl cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Prev</span>
        </span>
      )}

      {/* Numbered Page Links */}
      <div className="flex items-center space-x-1">
        {pages.map((p, idx) => {
          if (typeof p === 'string') {
            return (
              <span
                key={`ellipsis-${idx}`}
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-xs text-gray-500 font-bold"
              >
                ...
              </span>
            );
          }

          const isCurrent = p === currentPage;
          return isCurrent ? (
            <span
              key={p}
              aria-current="page"
              className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-xs sm:text-sm font-black text-[#090D0C] bg-[#58F287] rounded-full border border-[#58F287] shadow-md shadow-[#58F287]/30"
            >
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={createPageUrl(p)}
              aria-label={`Go to page ${p}`}
              className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-xs sm:text-sm font-semibold text-[#8E9E94] bg-[#0E1611] border border-white/10 rounded-full hover:border-[#58F287] hover:text-[#F5F8F5] transition-colors"
            >
              {p}
            </Link>
          );
        })}
      </div>

      {/* Next Page Link */}
      {currentPage < totalPages ? (
        <Link
          href={createPageUrl(currentPage + 1)}
          rel="next"
          aria-label="Go to next page"
          className="flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-semibold text-gray-300 bg-surface-card border border-surface-border rounded-xl hover:bg-surface-cardHover hover:text-white transition-colors"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-semibold text-gray-600 bg-surface-card/30 border border-surface-border/30 rounded-xl cursor-not-allowed"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}
