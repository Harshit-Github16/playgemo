import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getCanonicalUrl } from '@/lib/seo/config';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Shield, Lock, Eye, FileText, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | PlayGemo',
  description:
    'Read the official PlayGemo Privacy Policy. Learn about our commitment to user privacy, cookie usage, advertising standards (Google AdSense & GameMonetize), and child safety (COPPA).',
  alternates: {
    canonical: getCanonicalUrl('/privacy-policy'),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbs = [{ name: 'Privacy Policy', item: '/privacy-policy' }];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <header className="p-8 sm:p-10 rounded-3xl bg-[#101118] border border-zinc-900 space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#02fe02]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#02fe02]/10 border border-[#02fe02]/30 text-[#02fe02] text-xs font-bold uppercase tracking-wider">
          <Shield className="w-3.5 h-3.5 text-[#02fe02]" aria-hidden="true" />
          <span>User Data Protection & Privacy</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-3xl leading-relaxed">
          At PlayGemo (accessible at <span className="text-[#02fe02] font-semibold">https://playgemo.com</span>), the privacy of our players is of paramount importance. This document outlines the types of information collected and recorded by PlayGemo and how we utilize it.
        </p>
        <div className="pt-2 text-xs text-zinc-500 flex items-center gap-4">
          <span>Effective Date: November 2024</span>
          <span>•</span>
          <span>Last Updated: November 2024</span>
        </div>
      </header>

      {/* Content Body */}
      <div className="space-y-8 text-zinc-300 text-sm sm:text-base leading-relaxed">
        {/* Section 1: Anonymous Access */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <div className="flex items-center gap-2.5 text-white">
            <CheckCircle2 className="w-5 h-5 text-[#02fe02]" aria-hidden="true" />
            <h2 className="text-xl font-bold">1. 100% Anonymous Gameplay — No Registration Required</h2>
          </div>
          <p className="text-zinc-400">
            PlayGemo does <strong className="text-white">not</strong> require user registration, accounts, passwords, email submissions, or payment details to play our browser games. You can play all online catalog titles freely, privately, and anonymously.
          </p>
        </section>

        {/* Section 2: Log Files & Technical Data */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <div className="flex items-center gap-2.5 text-white">
            <FileText className="w-5 h-5 text-[#02fe02]" aria-hidden="true" />
            <h2 className="text-xl font-bold">2. Log Files & Standard Web Diagnostics</h2>
          </div>
          <p className="text-zinc-400">
            Like virtually all modern web servers, PlayGemo utilizes standard server log files. The data logged includes Internet Protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamps, referring/exit pages, and number of clicks. This data is not linked to any personally identifiable information and is used exclusively for site administration, detecting server errors, and traffic trend analysis.
          </p>
        </section>

        {/* Section 3: Advertising Partners & Cookies (Google AdSense & GameMonetize) */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-4">
          <div className="flex items-center gap-2.5 text-white">
            <Eye className="w-5 h-5 text-[#02fe02]" aria-hidden="true" />
            <h2 className="text-xl font-bold">3. Advertising Partners & Cookies (Google & GameMonetize)</h2>
          </div>
          <p className="text-zinc-400">
            To provide thousands of free games without subscriptions, PlayGemo partners with third-party advertising networks, including <strong className="text-white">Google AdSense</strong> and <strong className="text-white">GameMonetize</strong>.
          </p>
          <div className="space-y-3 pl-4 border-l-2 border-[#02fe02]/40 text-xs sm:text-sm text-zinc-400">
            <p>
              • <strong className="text-white">Google DoubleClick DART Cookies:</strong> Google is a third-party vendor on our site. It uses cookies (known as DART cookies) to serve ads to our site visitors based on their visit to playgemo.com and other websites on the internet. Visitors may choose to decline the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy at <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-[#02fe02] hover:underline">policies.google.com/technologies/ads</a>.
            </p>
            <p>
              • <strong className="text-white">Authorized Digital Sellers (ads.txt):</strong> PlayGemo maintains an officially verified <Link href="/ads.txt" className="text-[#02fe02] hover:underline font-semibold">ads.txt</Link> record to ensure authorized inventory monetization and prevent fraudulent ad traffic.
            </p>
            <p>
              • <strong className="text-white">GameMonetize Distribution Network:</strong> Games embedded on PlayGemo are distributed via verified GameMonetize publishing contracts. Game distributors may employ non-identifying telemetry to record gameplay completion rates and game session health.
            </p>
          </div>
        </section>

        {/* Section 4: Children's Online Privacy Protection Act (COPPA) */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <div className="flex items-center gap-2.5 text-white">
            <Lock className="w-5 h-5 text-[#02fe02]" aria-hidden="true" />
            <h2 className="text-xl font-bold">4. Children&apos;s Information (COPPA Compliance)</h2>
          </div>
          <p className="text-zinc-400">
            Protecting the privacy of young children using the internet is an utmost priority. PlayGemo does not knowingly collect any Personal Identifiable Information from children under the age of 13. If a parent or guardian believes that PlayGemo has inadvertently recorded personally identifiable data of a minor, please contact us immediately at <span className="text-[#02fe02] font-semibold">privacy@playgemo.com</span> and we will swiftly purge such records.
          </p>
        </section>

        {/* Section 5: GDPR & CCPA Rights */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-3">
          <h2 className="text-xl font-bold text-white">5. GDPR & CCPA Data Privacy Rights</h2>
          <p className="text-zinc-400">
            Under the General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA), users possess rights regarding data access, rectification, erasure, and objection to processing. Because PlayGemo operates as an anonymous free gaming hub and maintains no user accounts, we do not store customer databases or personal profiles.
          </p>
        </section>

        {/* Section 6: Contact Information */}
        <section className="p-6 sm:p-8 rounded-2xl bg-[#101118] border border-zinc-900 space-y-3 text-center sm:text-left">
          <h2 className="text-xl font-bold text-white">Questions & Inquiries</h2>
          <p className="text-zinc-400 text-sm">
            If you have questions about our Privacy Policy or request clarifications regarding data usage, please feel free to contact us via our <Link href="/contact" className="text-[#02fe02] font-bold hover:underline">Contact Page</Link> or email us directly at <span className="text-white font-mono">privacy@playgemo.com</span>.
          </p>
        </section>
      </div>
    </div>
  );
}
