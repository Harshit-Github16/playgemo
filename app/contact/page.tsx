import React from 'react';
import type { Metadata } from 'next';
import { getCanonicalUrl } from '@/lib/seo/config';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';
import { Mail, MessageSquare, Shield, HelpCircle, Code2, AlertTriangle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us - Player Support & Game Inquiries | PlayGemo',
  description:
    'Need help with a game, want to submit an HTML5 game, or have partnership questions? Get in touch with the PlayGemo team.',
  alternates: {
    canonical: getCanonicalUrl('/contact'),
  },
  openGraph: {
    title: 'Contact PlayGemo - Player Support & Inquiries',
    description:
      'Need help with a game, want to submit an HTML5 game, or have partnership questions? Get in touch with the PlayGemo team.',
    url: getCanonicalUrl('/contact'),
  },
};

export default function ContactPage() {
  const breadcrumbs = [{ name: 'Contact Us', item: '/contact' }];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <header className="p-8 sm:p-10 rounded-3xl bg-[#101118] border border-zinc-900 space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#02fe02]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#02fe02]/10 border border-[#02fe02]/30 text-[#02fe02] text-xs font-bold uppercase tracking-wider">
          <Mail className="w-3.5 h-3.5 text-[#02fe02]" aria-hidden="true" />
          <span>24/7 Dedicated Support</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Contact <span className="text-[#02fe02]">PlayGemo</span>
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-3xl leading-relaxed">
          Have questions about a game, encountered a technical bug, or looking to distribute your HTML5 titles to millions of web players? Reach out to our specialized teams below.
        </p>
      </header>

      {/* Main Grid: Contact Channels + Interactive Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Cards (Left Column) */}
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#02fe02]/10 flex items-center justify-center text-[#02fe02]">
              <MessageSquare className="w-4.5 h-4.5" />
            </div>
            <h2 className="text-base font-bold text-white">General & Player Support</h2>
            <p className="text-xs text-zinc-400">
              Assistance with game loading, gameplay questions, or feedback.
            </p>
            <p className="text-sm font-bold text-[#02fe02]">
              support@playgemo.com
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#02fe02]/10 flex items-center justify-center text-[#02fe02]">
              <Code2 className="w-4.5 h-4.5" />
            </div>
            <h2 className="text-base font-bold text-white">Developer Partnerships</h2>
            <p className="text-xs text-zinc-400">
              Submit your games or inquire about GameMonetize feed distribution.
            </p>
            <p className="text-sm font-bold text-[#02fe02]">
              partners@playgemo.com
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0e0f17] border border-zinc-900 space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#02fe02]/10 flex items-center justify-center text-[#02fe02]">
              <AlertTriangle className="w-4.5 h-4.5" />
            </div>
            <h2 className="text-base font-bold text-white">Copyright & DMCA Inquiries</h2>
            <p className="text-xs text-zinc-400">
              Fast intellectual property review and takedown requests.
            </p>
            <p className="text-sm font-bold text-[#02fe02]">
              dmca@playgemo.com
            </p>
          </div>
        </div>

        {/* Interactive Form (Right Column, 2 cols wide) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-1">
            <h2 className="text-xl font-black text-white tracking-tight mb-2">Send Us a Direct Message</h2>
            <p className="text-xs text-zinc-400 mb-4">
              Fill out the form below and our operations desk will promptly route your inquiry.
            </p>
          </div>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
