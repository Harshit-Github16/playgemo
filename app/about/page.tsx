import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getCanonicalUrl } from '@/lib/seo/config';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  Gamepad2,
  Zap,
  ShieldCheck,
  Smartphone,
  Globe2,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us - Play Free Online HTML5 Games | PlayGemo',
  description:
    'Learn about PlayGemo, our mission to democratize free browser gaming worldwide, and our advanced HTML5/WebGL game distribution catalog.',
  alternates: {
    canonical: getCanonicalUrl('/about'),
  },
  openGraph: {
    title: 'About PlayGemo - Free Browser Gaming Platform',
    description:
      'Learn about PlayGemo, our mission to democratize free browser gaming worldwide, and our advanced HTML5/WebGL game distribution catalog.',
    url: getCanonicalUrl('/about'),
  },
};

export default function AboutPage() {
  const breadcrumbs = [{ name: 'About Us', item: '/about' }];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero Header Banner */}
      <header className="p-8 sm:p-12 rounded-3xl bg-[#101118] border border-zinc-900 space-y-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-96 h-96 bg-[#02fe02]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#02fe02]/10 border border-[#02fe02]/30 text-[#02fe02] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#02fe02]" aria-hidden="true" />
          <span>Next-Generation Browser Gaming</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
          About <span className="text-[#02fe02]">PlayGemo</span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-zinc-300 max-w-3xl leading-relaxed">
          PlayGemo was founded with an ambitious mission: to eliminate the friction from modern gaming. We believe everyone deserves instant access to high-definition, immersive arcade games without paywalls, lengthy download screens, storage constraints, or invasive software installations.
        </p>

        {/* Key Platform Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-zinc-800/80">
          <div className="p-4 rounded-2xl bg-[#0c0d14] border border-zinc-800/80 text-center">
            <span className="block text-2xl sm:text-3xl font-black text-[#02fe02]">2,000+</span>
            <span className="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-wider font-semibold">Free Games</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0d14] border border-zinc-800/80 text-center">
            <span className="block text-2xl sm:text-3xl font-black text-[#02fe02]">10+</span>
            <span className="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-wider font-semibold">Genres</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0d14] border border-zinc-800/80 text-center">
            <span className="block text-2xl sm:text-3xl font-black text-[#02fe02]">0</span>
            <span className="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-wider font-semibold">Downloads Needed</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#0c0d14] border border-zinc-800/80 text-center">
            <span className="block text-2xl sm:text-3xl font-black text-[#02fe02]">100%</span>
            <span className="text-[11px] sm:text-xs text-zinc-400 uppercase tracking-wider font-semibold">Free to Play</span>
          </div>
        </div>
      </header>

      {/* Main Philosophy Sections */}
      <section className="space-y-8 text-zinc-300 text-sm sm:text-base leading-relaxed">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-3">
            <Globe2 className="w-6 h-6 text-[#02fe02]" />
            <span>The Power of the Open Web</span>
          </h2>
          <p className="text-zinc-400 leading-relaxed">
            With modern advancements in WebGL 2.0, WebAssembly, and HTML5 Canvas engines, web browsers have transformed into full-fledged console environments. High-speed racing simulators, tactical first-person shooters, multiplayer arenas, and physics puzzles can now run directly inside Google Chrome, Apple Safari, Mozilla Firefox, and Microsoft Edge at 60 FPS without ever touching your system disk storage.
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#02fe02]/10 flex items-center justify-center text-[#02fe02]">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Instant Frictionless Play</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Every title loads within seconds. Whether you have 5 minutes between work calls or hours over the weekend, jump right into the action instantly.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#02fe02]/10 flex items-center justify-center text-[#02fe02]">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Universal Responsive Play</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Play seamlessly on desktop PCs, laptops, iPads, tablets, and smartphones. Controls dynamically adapt between keyboard/mouse precision and multi-touch gestures.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#02fe02]/10 flex items-center justify-center text-[#02fe02]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Curated & Family Safe</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Every game in our catalog is vetted from authorized game publishing partners (such as GameMonetize) for cybersecurity, performance, and family-friendly standards.
            </p>
          </div>
        </div>

        {/* Developer Partnerships Section */}
        <div className="p-8 rounded-3xl bg-[#0e0f17] border border-zinc-900 space-y-4">
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Users className="w-5 h-5 text-[#02fe02]" />
            <span>Empowering Independent Game Developers</span>
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed">
            At PlayGemo, we collaborate with thousands of passionate indie game studios, solo programmers, and international game creators. By syndicating games from verified distribution feeds, we help game makers monetize their craft while reaching millions of global players.
          </p>
          <div className="pt-2 flex flex-wrap gap-3 text-xs">
            <Link
              href="/categories/racing"
              className="px-3.5 py-1.5 rounded-lg bg-[#141520] hover:bg-[#1a1b2a] text-[#02fe02] border border-[#02fe02]/30 font-semibold transition-colors"
            >
              Explore Racing Games →
            </Link>
            <Link
              href="/categories/action"
              className="px-3.5 py-1.5 rounded-lg bg-[#141520] hover:bg-[#1a1b2a] text-[#02fe02] border border-[#02fe02]/30 font-semibold transition-colors"
            >
              Explore Action Games →
            </Link>
            <Link
              href="/categories/3d"
              className="px-3.5 py-1.5 rounded-lg bg-[#141520] hover:bg-[#1a1b2a] text-[#02fe02] border border-[#02fe02]/30 font-semibold transition-colors"
            >
              Explore 3D WebGL Games →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
