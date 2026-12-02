import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getCanonicalUrl } from '@/lib/seo/config';
import Breadcrumbs from '@/components/Breadcrumbs';
import { FileText, ShieldAlert, Award, Scale, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms and Conditions | PlayGemo',
  description:
    'Review the official Terms and Conditions of PlayGemo. Understand your user rights, intellectual property boundaries, and game usage policies.',
  alternates: {
    canonical: getCanonicalUrl('/terms-and-conditions'),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  const breadcrumbs = [{ name: 'Terms & Conditions', item: '/terms-and-conditions' }];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <header className="p-8 sm:p-10 rounded-3xl bg-[#101118] border border-zinc-900 space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#02fe02]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#02fe02]/10 border border-[#02fe02]/30 text-[#02fe02] text-xs font-bold uppercase tracking-wider">
          <Scale className="w-3.5 h-3.5 text-[#02fe02]" aria-hidden="true" />
          <span>User Agreement & Policies</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Terms and Conditions
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-3xl leading-relaxed">
          Welcome to PlayGemo. By accessing or using our free online gaming platform at <span className="text-[#02fe02] font-semibold">https://playgemo.com</span>, you agree to comply with and be bound by the following terms and conditions.
        </p>

        <div className="pt-2 text-xs text-zinc-500 flex items-center gap-4">
          <span>Effective Date: November 2024</span>
          <span>•</span>
          <span>Version: 2.0</span>
        </div>
      </header>

      {/* Terms Content Body */}
      <div className="space-y-8 text-zinc-300 text-sm sm:text-base leading-relaxed">
        {/* Clause 1: Acceptance */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-[#02fe02] font-mono text-sm">01.</span> Acceptance of Terms
          </h2>
          <p className="text-zinc-400">
            By visiting PlayGemo or playing any game on our website, you signify your unreserved agreement to these Terms and Conditions and our <Link href="/privacy-policy" className="text-[#02fe02] hover:underline font-semibold">Privacy Policy</Link>. If you disagree with any portion of these terms, please discontinue use of the site immediately.
          </p>
        </section>

        {/* Clause 2: License & Permitted Use */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-[#02fe02] font-mono text-sm">02.</span> Permitted License & Fair Gameplay
          </h2>
          <p className="text-zinc-400">
            PlayGemo grants you a personal, revocable, non-exclusive, non-transferable license to access and play games solely for personal, non-commercial entertainment. You agree not to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-zinc-400">
            <li>Attempt to decompile, reverse-engineer, or scrape raw game source files without written developer consent.</li>
            <li>Use automated bots, click farms, or malicious scripts to artificially inflate gameplay stats or manipulate ad impressions.</li>
            <li>Bypass or disable any security layers, iframe sandbox restrictions, or ad-delivery protocols.</li>
          </ul>
        </section>

        {/* Clause 3: Intellectual Property & Distribution */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-[#02fe02] font-mono text-sm">03.</span> Intellectual Property & Game Distribution Rights
          </h2>
          <p className="text-zinc-400">
            All games, characters, artwork, audio, trademarks, and associated software remain the exclusive intellectual property of their original developers and publisher networks. PlayGemo embeds games through official partner distribution agreements (including GameMonetize). If you believe your copyrighted work is hosted without authorization, contact our designated DMCA agent at <span className="text-[#02fe02] font-mono">dmca@playgemo.com</span> for immediate investigation and takedown.
          </p>
        </section>

        {/* Clause 4: Third-Party Advertisements */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-[#02fe02] font-mono text-sm">04.</span> Third-Party Links & Advertising
          </h2>
          <p className="text-zinc-400">
            PlayGemo may display banner advertisements served by reputable third-party ad networks (e.g., Google AdSense). Clicking on third-party links may direct you to external web properties that are not governed by PlayGemo. We encourage you to review the terms and privacy statements of any third-party websites you visit.
          </p>
        </section>

        {/* Clause 5: Disclaimers & Limitation of Liability */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <span className="text-[#02fe02] font-mono text-sm">05.</span> Warranty Disclaimer & Liability Limits
          </h2>
          <p className="text-zinc-400">
            All games and services on PlayGemo are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind. While we strive to ensure 100% uptime and glitch-free gaming, PlayGemo does not guarantee that game sessions will be uninterrupted, error-free, or compatible with obsolete browser software.
          </p>
        </section>

        {/* Contact Info Footer */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#101118] border border-zinc-900 space-y-3 text-center sm:text-left">
          <h2 className="text-xl font-bold text-white">Questions Concerning Terms</h2>
          <p className="text-zinc-400 text-sm">
            For inquiries regarding our Terms and Conditions, please reach out via our <Link href="/contact" className="text-[#02fe02] font-bold hover:underline">Contact Page</Link> or email our legal team at <span className="text-white font-mono">legal@playgemo.com</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
