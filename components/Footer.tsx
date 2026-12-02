import React from 'react';
import Link from 'next/link';
import { Gamepad2, Heart } from 'lucide-react';
import { PRIMARY_CATEGORY_SLUGS, CATEGORIES } from '@/lib/categories';

export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-[#EEF4EE] dark:bg-[#090D0C] text-[#4A5D52] dark:text-[#8E9E94] text-sm mt-20 relative z-10 transition-colors">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              aria-label="PlayGemo Home"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#58F287] text-[#090D0C] shadow-md shadow-[#58F287]/20 group-hover:bg-[#8DFFAF] transition-colors">
                <Gamepad2 className="h-5 w-5 fill-current" />
              </div>
              <span className="text-xl font-black text-[#080B09] dark:text-[#F5F8F5] group-hover:text-[#16A34A] dark:group-hover:text-[#58F287] transition-colors">
                PlayGemo
              </span>
            </Link>

            <p className="text-xs text-[#4A5D52] dark:text-[#8E9E94] leading-relaxed">
              PlayGemo is your premier web gaming portal for discovering and playing thousands of free HTML5 browser games. Instant play, no downloads. Enjoy racing, 3D, action, and puzzle games on any device.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-[#080B09] dark:text-[#B6C4BA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A] dark:bg-[#58F287] animate-pulse" />
              <span>Instant Web Play • 100% Free</span>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-[#080B09] dark:text-[#F5F8F5] font-bold text-xs uppercase tracking-wider mb-4">
              Top Categories
            </h4>
            <ul className="space-y-2.5 text-xs">
              {PRIMARY_CATEGORY_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/categories/${slug}`}
                    className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors"
                  >
                    {CATEGORIES[slug]?.name || slug} Games
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Genres */}
          <div>
            <h4 className="text-[#080B09] dark:text-[#F5F8F5] font-bold text-xs uppercase tracking-wider mb-4">
              Game Genres
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/categories/3d" className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors">
                  3D WebGL Games
                </Link>
              </li>
              <li>
                <Link href="/categories/shooting" className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors">
                  Shooting Games
                </Link>
              </li>
              <li>
                <Link href="/categories/arcade" className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors">
                  Arcade Games
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors">
                  Search All 2,000+ Games
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-[#080B09] dark:text-[#F5F8F5] font-bold text-xs uppercase tracking-wider mb-4">
              Platform & Legal
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/about" className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors">
                  About PlayGemo
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-[#16A34A] dark:hover:text-[#58F287] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-black/10 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4A5D52] dark:text-[#8E9E94]">
          <p>© {new Date().getFullYear()} PlayGemo. All rights reserved. Games powered by official GameMonetize publisher distribution network.</p>
          <p className="flex items-center gap-1.5">
            Engineered with <Heart className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#58F287] fill-current inline" aria-hidden="true" /> for fast browser gaming
          </p>
        </div>
      </div>
    </footer>
  );
}
