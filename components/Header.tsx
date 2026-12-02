'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Menu, X, Gamepad2 } from 'lucide-react';
import { PRIMARY_CATEGORY_SLUGS, CATEGORIES } from '@/lib/categories';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 w-full">
      <nav
        aria-label="Primary Navigation"
        className="w-full border-b border-black/10 dark:border-white/10 bg-[#F5F8F5]/90 dark:bg-[#090D0C]/90 text-[#080B09] dark:text-white backdrop-blur-xl transition-all"
      >
        <div className="mx-auto flex h-20 w-full items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-12">
          {/* Logo / Brand Name in Nilo Aesthetic */}
          <div className="flex shrink-0 items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              aria-label="PlayGemo - Free Online Games"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#58F287] text-[#090D0C] shadow-lg shadow-[#58F287]/25 group-hover:scale-105 group-hover:bg-[#8DFFAF] transition-all">
                <Gamepad2 className="h-6 w-6 fill-current" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-[#080B09] dark:text-[#F5F8F5] group-hover:text-[#16A34A] dark:group-hover:text-[#58F287] transition-colors flex items-center gap-1.5">
                  PlayGemo
                  <span className="inline-block w-2 h-2 rounded-full bg-[#16A34A] dark:bg-[#58F287] animate-pulse" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A5D52] dark:text-[#8E9E94] -mt-0.5">
                  Instant Web Games
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation (Nilo-style Pill Links) */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-semibold text-[#080B09] dark:text-[#F5F8F5] transition-all hover:bg-black/[0.06] dark:hover:bg-white/[0.06] hover:text-[#16A34A] dark:hover:text-[#58F287]"
            >
              Home
            </Link>
            {PRIMARY_CATEGORY_SLUGS.map((slug) => {
              const cat = CATEGORIES[slug];
              return (
                <Link
                  key={slug}
                  href={`/categories/${slug}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-semibold text-[#080B09] dark:text-[#F5F8F5] transition-all hover:bg-black/[0.06] dark:hover:bg-white/[0.06] hover:text-[#16A34A] dark:hover:text-[#58F287]"
                >
                  {cat?.name || slug}
                </Link>
              );
            })}
            <Link
              href="/categories/arcade"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-semibold text-[#080B09] dark:text-[#F5F8F5] transition-all hover:bg-black/[0.06] dark:hover:bg-white/[0.06] hover:text-[#16A34A] dark:hover:text-[#58F287]"
            >
              Arcade
            </Link>
            <Link
              href="/categories/shooting"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[14px] font-semibold text-[#080B09] dark:text-[#F5F8F5] transition-all hover:bg-black/[0.06] dark:hover:bg-white/[0.06] hover:text-[#16A34A] dark:hover:text-[#58F287]"
            >
              Shooting
            </Link>
          </div>

          {/* Action CTAs: Theme Toggle, Search & Play Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle />

            <Link
              href="/search"
              aria-label="Search online games"
              className="hidden sm:flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[#4A5D52] dark:text-[#8E9E94] hover:border-[#16A34A]/40 dark:hover:border-[#58F287]/40 hover:text-[#080B09] dark:hover:text-white transition-all"
            >
              <Search className="w-4 h-4 text-[#16A34A] dark:text-[#58F287]" aria-hidden="true" />
              <span>Search games...</span>
            </Link>

            <Link
              href="/#games"
              className="inline-flex items-center gap-2 rounded-full bg-[#58F287] px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-[#090D0C] shadow-md shadow-[#58F287]/20 hover:bg-[#8DFFAF] transition-all"
            >
              <span>Play Now</span>
              <span className="text-base font-black">↗</span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.04] text-[#4A5D52] dark:text-[#8E9E94] hover:text-[#080B09] dark:hover:text-white hover:border-[#58F287]/40 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#16A34A] dark:text-[#58F287]" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-black/10 dark:border-white/10 bg-white/95 dark:bg-[#0E1611]/98 backdrop-blur-2xl px-6 py-5 space-y-3 shadow-2xl">
          <Link
            href="/search"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.04] text-sm font-semibold text-[#4A5D52] dark:text-[#8E9E94] hover:text-[#080B09] dark:hover:text-white mb-2"
          >
            <Search className="w-4 h-4 text-[#16A34A] dark:text-[#58F287]" aria-hidden="true" />
            <span>Search all games...</span>
          </Link>

          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-[#080B09] dark:text-[#F5F8F5] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors"
            >
              Home
            </Link>
            {PRIMARY_CATEGORY_SLUGS.map((slug) => {
              const cat = CATEGORIES[slug];
              return (
                <Link
                  key={slug}
                  href={`/categories/${slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-[#080B09] dark:text-[#F5F8F5] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors"
                >
                  {cat?.name || slug} Games
                </Link>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              href="/#games"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#58F287] py-3 text-sm font-bold text-[#090D0C] shadow-lg shadow-[#58F287]/25"
            >
              <span>Instant Play Free</span>
              <span className="font-bold">↗</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
